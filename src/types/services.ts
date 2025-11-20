// Service interface definitions
import type {
  DiffResult,
  DiffOptions,
  DiffChunk,
  DiffStatistics,
  DetectedIssue,
  DiffSession,
  ViewSettings,
  ExportOptions,
} from './index';

// DiffEngine Service Interface
export interface IDiffEngine {
  computeDiff(
    oldText: string,
    newText: string,
    options?: DiffOptions
  ): Promise<DiffResult>;
  computeStatistics(
    oldText: string,
    newText: string,
    chunks: DiffChunk[]
  ): DiffStatistics;
  detectIssues(text: string, side: 'left' | 'right'): DetectedIssue[];
}

// Storage Service Interface
export interface IStorageService {
  saveSession(session: DiffSession): Promise<void>;
  loadSession(id: string): Promise<DiffSession | null>;
  listSessions(): Promise<DiffSession[]>;
  deleteSession(id: string): Promise<void>;
  autoSave(leftText: string, rightText: string): void;
  loadAutoSaved(): { leftText: string; rightText: string } | null;
  saveSettings(settings: ViewSettings): void;
  loadSettings(): ViewSettings | null;
}

// Export Service Interface
export interface IExportService {
  exportToHTML(diffResult: DiffResult, options: ExportOptions): string;
  exportToJSON(diffResult: DiffResult, options: ExportOptions): string;
  exportToText(diffResult: DiffResult, options: ExportOptions): string;
  downloadFile(content: string, filename: string, mimeType: string): void;
}

// Issue Detector Interface
export interface IIssueDetector {
  detectIssues(text: string, side: 'left' | 'right'): DetectedIssue[];
  detectTrailingSpaces(text: string): DetectedIssue[];
  detectMixedLineEndings(text: string): DetectedIssue[];
  detectMixedIndentation(text: string): DetectedIssue[];
  detectInvisibleUnicode(text: string): DetectedIssue[];
}
