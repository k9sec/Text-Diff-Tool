import type { AppState, AppAction } from '../types';

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LEFT_TEXT':
      return { ...state, leftText: action.payload };

    case 'SET_RIGHT_TEXT':
      return { ...state, rightText: action.payload };

    case 'SET_DIFF_RESULT':
      return { ...state, diffResult: action.payload, isComputing: false };

    case 'SET_COMPUTING':
      return { ...state, isComputing: action.payload };

    case 'SET_COMPUTE_PROGRESS':
      return { ...state, computeProgress: action.payload };

    case 'UPDATE_VIEW_SETTINGS':
      return {
        ...state,
        viewSettings: { ...state.viewSettings, ...action.payload },
      };

    case 'NAVIGATE_CHUNK': {
      if (!state.diffResult || state.diffResult.chunks.length === 0) {
        return state;
      }

      const maxIndex = state.diffResult.chunks.length - 1;
      let newIndex = state.currentChunkIndex;

      if (action.payload === 'next') {
        newIndex = Math.min(state.currentChunkIndex + 1, maxIndex);
      } else {
        newIndex = Math.max(state.currentChunkIndex - 1, 0);
      }

      return { ...state, currentChunkIndex: newIndex };
    }

    case 'SET_CURRENT_CHUNK_INDEX':
      return { ...state, currentChunkIndex: action.payload };

    case 'HIGHLIGHT_ISSUE':
      return { ...state, highlightedIssue: action.payload };

    case 'LOAD_SESSION':
      return {
        ...state,
        leftText: action.payload.leftText,
        rightText: action.payload.rightText,
        viewSettings: action.payload.settings,
        currentSessionId: action.payload.id,
      };

    case 'SAVE_SESSION': {
      const sessions = state.sessions.filter((s) => s.id !== action.payload.id);
      return {
        ...state,
        sessions: [action.payload, ...sessions],
        currentSessionId: action.payload.id,
      };
    }

    case 'SET_SESSIONS':
      return { ...state, sessions: action.payload };

    case 'DELETE_SESSION': {
      const sessions = state.sessions.filter((s) => s.id !== action.payload);
      const currentSessionId =
        state.currentSessionId === action.payload ? null : state.currentSessionId;
      return { ...state, sessions, currentSessionId };
    }

    case 'SET_CURRENT_SESSION_ID':
      return { ...state, currentSessionId: action.payload };

    case 'TOGGLE_SIDEBAR':
      return { ...state, isSidebarOpen: !state.isSidebarOpen };

    case 'SET_ACTIVE_PANEL':
      return { ...state, activePanel: action.payload };

    case 'CLEAR_ALL':
      return {
        ...state,
        leftText: '',
        rightText: '',
        diffResult: null,
        currentChunkIndex: 0,
        highlightedIssue: null,
        currentSessionId: null,
      };

    case 'SHOW_NOTIFICATION':
      return { ...state, notification: action.payload };

    case 'CLEAR_NOTIFICATION':
      return { ...state, notification: null };

    default:
      return state;
  }
}
