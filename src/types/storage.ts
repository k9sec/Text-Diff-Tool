// Local storage data structure types
import type { DiffSession, ViewSettings } from './index';

export interface StoredData {
  autoSave: AutoSaveData | null;
  sessions: DiffSession[];
  settings: ViewSettings | null;
  lastSessionId: string | null;
}

export interface AutoSaveData {
  leftText: string;
  rightText: string;
  timestamp: number;
}

export interface SerializedSession {
  id: string;
  name: string;
  timestamp: number;
  leftText: string;
  rightText: string;
  settings: ViewSettings;
}
