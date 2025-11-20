// Application constants and configuration

// Input limits
export const INPUT_LIMITS = {
  MAX_CHARS: 10_000_000, // 10MB
  WARNING_THRESHOLD: 1_000_000, // 1MB
  MAX_LINES: 100_000,
  VIRTUAL_SCROLL_THRESHOLD: 1000,
} as const;

// Performance thresholds
export const PERFORMANCE_THRESHOLDS = {
  DIFF_COMPUTATION_TIMEOUT: 30_000, // 30 seconds
  WORKER_SPAWN_DELAY: 2_000, // 2 seconds
  AUTO_SAVE_DEBOUNCE: 1_000, // 1 second
  PROGRESS_UPDATE_INTERVAL: 100, // 100ms
} as const;

// Storage keys
export const STORAGE_KEYS = {
  AUTO_SAVE: 'text-diff-autosave',
  SESSIONS: 'text-diff-sessions',
  SETTINGS: 'text-diff-settings',
  LAST_SESSION_ID: 'text-diff-last-session',
} as const;

// Error types
export enum ErrorType {
  DIFF_COMPUTATION_ERROR = 'DIFF_COMPUTATION_ERROR',
  STORAGE_ERROR = 'STORAGE_ERROR',
  EXPORT_ERROR = 'EXPORT_ERROR',
  PARSE_ERROR = 'PARSE_ERROR',
  WORKER_ERROR = 'WORKER_ERROR',
  MEMORY_ERROR = 'MEMORY_ERROR',
}

// Error interface
export interface AppError {
  type: ErrorType;
  message: string;
  details?: unknown;
  recoverable: boolean;
}

// Keyboard shortcuts
export const KEYBOARD_SHORTCUTS = {
  PASTE: 'ctrl+v',
  COMPUTE_DIFF: 'ctrl+d',
  EXPORT: 'ctrl+e',
  CLEAR_ALL: 'ctrl+k',
  NEXT_DIFF: 'n',
  PREV_DIFF: 'p',
} as const;

// Theme colors (for reference)
export const THEME_COLORS = {
  light: {
    background: '#ffffff',
    text: '#333333',
    added: '#d4edda',
    deleted: '#f8d7da',
    modified: '#fff3cd',
  },
  dark: {
    background: '#1e1e1e',
    text: '#d4d4d4',
    added: '#1e4620',
    deleted: '#5a1e1e',
    modified: '#4a4a1e',
  },
} as const;
