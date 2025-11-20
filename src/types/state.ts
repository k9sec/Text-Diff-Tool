// State management types for the application
import type { DiffResult, ViewSettings, DiffSession, DetectedIssue } from './index';

export interface AppState {
  // Text content
  leftText: string;
  rightText: string;

  // Diff results
  diffResult: DiffResult | null;
  isComputing: boolean;
  computeProgress: number;

  // View settings
  viewSettings: ViewSettings;

  // Navigation state
  currentChunkIndex: number;
  highlightedIssue: DetectedIssue | null;

  // Session management
  sessions: DiffSession[];
  currentSessionId: string | null;

  // UI state
  isSidebarOpen: boolean;
  activePanel: 'statistics' | 'issues' | 'sessions';
  notification: { message: string; type: 'success' | 'error' | 'info' } | null;
}

export type AppAction =
  | { type: 'SET_LEFT_TEXT'; payload: string }
  | { type: 'SET_RIGHT_TEXT'; payload: string }
  | { type: 'SET_DIFF_RESULT'; payload: DiffResult }
  | { type: 'SET_COMPUTING'; payload: boolean }
  | { type: 'SET_COMPUTE_PROGRESS'; payload: number }
  | { type: 'UPDATE_VIEW_SETTINGS'; payload: Partial<ViewSettings> }
  | { type: 'NAVIGATE_CHUNK'; payload: 'next' | 'prev' }
  | { type: 'SET_CURRENT_CHUNK_INDEX'; payload: number }
  | { type: 'HIGHLIGHT_ISSUE'; payload: DetectedIssue | null }
  | { type: 'LOAD_SESSION'; payload: DiffSession }
  | { type: 'SAVE_SESSION'; payload: DiffSession }
  | { type: 'SET_SESSIONS'; payload: DiffSession[] }
  | { type: 'DELETE_SESSION'; payload: string }
  | { type: 'SET_CURRENT_SESSION_ID'; payload: string | null }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_ACTIVE_PANEL'; payload: AppState['activePanel'] }
  | { type: 'CLEAR_ALL' }
  | { type: 'SHOW_NOTIFICATION'; payload: AppState['notification'] }
  | { type: 'CLEAR_NOTIFICATION' };

export const initialAppState: AppState = {
  leftText: '',
  rightText: '',
  diffResult: null,
  isComputing: false,
  computeProgress: 0,
  viewSettings: {
    viewMode: 'side-by-side',
    showLineNumbers: true,
    showWhitespace: false,
    diffLevel: 'line',
    theme: 'light',
  },
  currentChunkIndex: 0,
  highlightedIssue: null,
  sessions: [],
  currentSessionId: null,
  isSidebarOpen: true,
  activePanel: 'statistics',
  notification: null,
};
