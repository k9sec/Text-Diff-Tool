import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { AppState, AppAction, DiffSession } from '../types';
import { initialAppState } from '../types';
import { appReducer } from './useAppReducer';
import { DiffEngine } from '../services/DiffEngine';
import { StorageService } from '../services/StorageService';

interface DiffContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  computeDiff: () => Promise<void>;
  saveSession: (name: string) => Promise<void>;
  loadSession: (id: string) => Promise<void>;
  deleteSession: (id: string) => Promise<void>;
}

const DiffContext = createContext<DiffContextType | undefined>(undefined);

export const DiffProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);
  const diffEngine = React.useMemo(() => new DiffEngine(), []);
  const storageService = React.useMemo(() => new StorageService(), []);

  // Load auto-saved data and sessions on mount
  useEffect(() => {
    const loadInitialData = async () => {
      // Load auto-saved text
      const autoSaved = storageService.loadAutoSaved();
      if (autoSaved) {
        dispatch({ type: 'SET_LEFT_TEXT', payload: autoSaved.leftText });
        dispatch({ type: 'SET_RIGHT_TEXT', payload: autoSaved.rightText });
      }

      // Load sessions
      const sessions = await storageService.listSessions();
      dispatch({ type: 'SET_SESSIONS', payload: sessions });

      // Load settings
      const settings = storageService.loadSettings();
      if (settings) {
        dispatch({ type: 'UPDATE_VIEW_SETTINGS', payload: settings });
      }
    };

    loadInitialData();
  }, [storageService]);

  // Auto-save text changes
  useEffect(() => {
    if (state.leftText || state.rightText) {
      storageService.autoSave(state.leftText, state.rightText);
    }
  }, [state.leftText, state.rightText, storageService]);

  // Save settings changes
  useEffect(() => {
    storageService.saveSettings(state.viewSettings);
  }, [state.viewSettings, storageService]);

  const computeDiff = useCallback(async () => {
    dispatch({ type: 'SET_COMPUTING', payload: true });
    dispatch({ type: 'SET_COMPUTE_PROGRESS', payload: 0 });

    try {
      const result = await diffEngine.computeDiff(
        state.leftText,
        state.rightText,
        { diffLevel: state.viewSettings.diffLevel }
      );
      dispatch({ type: 'SET_DIFF_RESULT', payload: result });
      dispatch({ type: 'SET_COMPUTE_PROGRESS', payload: 100 });
    } catch (error) {
      console.error('Failed to compute diff:', error);
      dispatch({ type: 'SET_COMPUTING', payload: false });
      dispatch({
        type: 'SHOW_NOTIFICATION',
        payload: {
          message: 'Failed to compute differences',
          type: 'error',
        },
      });
    }
  }, [state.leftText, state.rightText, state.viewSettings.diffLevel, diffEngine]);

  const saveSession = useCallback(
    async (name: string) => {
      const session: DiffSession = {
        id: `session-${Date.now()}`,
        name,
        timestamp: Date.now(),
        leftText: state.leftText,
        rightText: state.rightText,
        settings: state.viewSettings,
      };

      try {
        await storageService.saveSession(session);
        dispatch({ type: 'SAVE_SESSION', payload: session });
        dispatch({
          type: 'SHOW_NOTIFICATION',
          payload: {
            message: `Session "${name}" saved successfully`,
            type: 'success',
          },
        });
      } catch (error) {
        console.error('Failed to save session:', error);
        dispatch({
          type: 'SHOW_NOTIFICATION',
          payload: {
            message: 'Failed to save session',
            type: 'error',
          },
        });
      }
    },
    [state.leftText, state.rightText, state.viewSettings, storageService]
  );

  const loadSession = useCallback(
    async (id: string) => {
      try {
        const session = await storageService.loadSession(id);
        if (session) {
          dispatch({ type: 'LOAD_SESSION', payload: session });
          dispatch({
            type: 'SHOW_NOTIFICATION',
            payload: {
              message: `Session "${session.name}" loaded`,
              type: 'success',
            },
          });
        }
      } catch (error) {
        console.error('Failed to load session:', error);
        dispatch({
          type: 'SHOW_NOTIFICATION',
          payload: {
            message: 'Failed to load session',
            type: 'error',
          },
        });
      }
    },
    [storageService]
  );

  const deleteSession = useCallback(
    async (id: string) => {
      try {
        await storageService.deleteSession(id);
        dispatch({ type: 'DELETE_SESSION', payload: id });
        dispatch({
          type: 'SHOW_NOTIFICATION',
          payload: {
            message: 'Session deleted',
            type: 'success',
          },
        });
      } catch (error) {
        console.error('Failed to delete session:', error);
        dispatch({
          type: 'SHOW_NOTIFICATION',
          payload: {
            message: 'Failed to delete session',
            type: 'error',
          },
        });
      }
    },
    [storageService]
  );

  const value: DiffContextType = {
    state,
    dispatch,
    computeDiff,
    saveSession,
    loadSession,
    deleteSession,
  };

  return <DiffContext.Provider value={value}>{children}</DiffContext.Provider>;
};

export const useDiff = (): DiffContextType => {
  const context = useContext(DiffContext);
  if (!context) {
    throw new Error('useDiff must be used within a DiffProvider');
  }
  return context;
};
