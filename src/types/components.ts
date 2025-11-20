// Component prop type definitions
import type {
  DiffResult,
  DiffStatistics,
  DetectedIssue,
  DiffSession,
  ViewMode,
  DiffLevel,
} from './index';

// Input Panel Props
export interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder: string;
  side: 'left' | 'right';
  charCount: number;
  lineCount: number;
  disabled?: boolean;
}

// Diff View Props
export interface DiffViewProps {
  diffResult: DiffResult;
  viewMode: ViewMode;
  diffLevel: DiffLevel;
  showLineNumbers: boolean;
  showWhitespace: boolean;
  onNavigate: (direction: 'next' | 'prev') => void;
  currentChunkIndex: number;
}

// Statistics Panel Props
export interface StatisticsPanelProps {
  statistics: DiffStatistics;
  onStatClick?: (statType: string) => void;
}

// Issue Detector Panel Props
export interface IssueDetectorPanelProps {
  issues: DetectedIssue[];
  onIssueClick: (issue: DetectedIssue) => void;
}

// Session Manager Props
export interface SessionManagerProps {
  sessions: DiffSession[];
  currentSessionId: string | null;
  onSave: (name: string) => void;
  onLoad: (sessionId: string) => void;
  onDelete: (sessionId: string) => void;
}

// Diff Chunk Renderer Props
export interface DiffChunkRendererProps {
  chunk: any; // Will be properly typed when implementing
  index: number;
  showLineNumbers: boolean;
  showWhitespace: boolean;
}

// Virtual Diff View Props
export interface VirtualDiffViewProps {
  chunks: any[]; // Will be properly typed when implementing
  height: number;
  itemHeight: number;
  showLineNumbers: boolean;
  showWhitespace: boolean;
}

// View Mode Selector Props
export interface ViewModeSelectorProps {
  currentMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

// Action Button Props
export interface ActionButtonProps {
  icon?: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

// Notification Props
export interface NotificationProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}
