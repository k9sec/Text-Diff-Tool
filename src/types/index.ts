// Core type definitions for the text diff tool

// Re-export all types from submodules
export * from './state';
export * from './services';
export * from './components';
export * from './constants';
export * from './storage';

export type DiffType = 'equal' | 'insert' | 'delete' | 'modify';

export interface CharacterDiff {
  type: 'equal' | 'insert' | 'delete';
  value: string;
  position: number;
}

export interface DiffChunk {
  type: DiffType;
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  content: string[];
  characterDiffs?: CharacterDiff[];
}

export interface DiffStatistics {
  totalChars: { old: number; new: number };
  totalLines: { old: number; new: number };
  totalWords: { old: number; new: number };
  changes: {
    linesAdded: number;
    linesDeleted: number;
    linesModified: number;
    charsAdded: number;
    charsDeleted: number;
  };
  similarity: number; // 0-100
}

export type IssueType =
  | 'trailing-space'
  | 'mixed-line-endings'
  | 'mixed-indentation'
  | 'invisible-unicode';

export type IssueSeverity = 'warning' | 'info';

export interface DetectedIssue {
  type: IssueType;
  line: number;
  column: number;
  message: string;
  severity: IssueSeverity;
}

export interface DiffResult {
  chunks: DiffChunk[];
  statistics: DiffStatistics;
  issues: DetectedIssue[];
}

export type ViewMode = 'side-by-side' | 'unified' | 'split';
export type DiffLevel = 'line' | 'character';
export type Theme = 'light' | 'dark';

export interface ViewSettings {
  viewMode: ViewMode;
  showLineNumbers: boolean;
  showWhitespace: boolean;
  diffLevel: DiffLevel;
  theme: Theme;
}

export interface DiffSession {
  id: string;
  name: string;
  timestamp: number;
  leftText: string;
  rightText: string;
  settings: ViewSettings;
}

export interface ExportOptions {
  format: 'html' | 'json' | 'text';
  includeStatistics: boolean;
  includeIssues: boolean;
}

export interface DiffOptions {
  diffLevel?: DiffLevel;
  ignoreWhitespace?: boolean;
  ignoreCase?: boolean;
}
