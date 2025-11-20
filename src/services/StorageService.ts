import type { IStorageService, DiffSession, ViewSettings, AutoSaveData } from '../types';
import { STORAGE_KEYS, PERFORMANCE_THRESHOLDS } from '../types';

export class StorageService implements IStorageService {
  private autoSaveTimeout: NodeJS.Timeout | null = null;

  async saveSession(session: DiffSession): Promise<void> {
    try {
      const sessions = await this.listSessions();
      const existingIndex = sessions.findIndex((s) => s.id === session.id);

      if (existingIndex >= 0) {
        sessions[existingIndex] = session;
      } else {
        sessions.push(session);
      }

      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    } catch (error) {
      if (this.isQuotaExceeded(error)) {
        throw new Error('Storage quota exceeded. Please delete some sessions.');
      }
      throw error;
    }
  }

  async loadSession(id: string): Promise<DiffSession | null> {
    try {
      const sessions = await this.listSessions();
      return sessions.find((s) => s.id === id) || null;
    } catch (error) {
      console.error('Failed to load session:', error);
      return null;
    }
  }

  async listSessions(): Promise<DiffSession[]> {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (!data) return [];
      
      const sessions = JSON.parse(data) as DiffSession[];
      // Sort by timestamp, newest first
      return sessions.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
      console.error('Failed to list sessions:', error);
      return [];
    }
  }

  async deleteSession(id: string): Promise<void> {
    try {
      const sessions = await this.listSessions();
      const filtered = sessions.filter((s) => s.id !== id);
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(filtered));

      // Clear last session ID if it was deleted
      const lastSessionId = localStorage.getItem(STORAGE_KEYS.LAST_SESSION_ID);
      if (lastSessionId === id) {
        localStorage.removeItem(STORAGE_KEYS.LAST_SESSION_ID);
      }
    } catch (error) {
      console.error('Failed to delete session:', error);
      throw error;
    }
  }

  autoSave(leftText: string, rightText: string): void {
    // Debounce auto-save
    if (this.autoSaveTimeout) {
      clearTimeout(this.autoSaveTimeout);
    }

    this.autoSaveTimeout = setTimeout(() => {
      try {
        const autoSaveData: AutoSaveData = {
          leftText,
          rightText,
          timestamp: Date.now(),
        };
        localStorage.setItem(STORAGE_KEYS.AUTO_SAVE, JSON.stringify(autoSaveData));
      } catch (error) {
        if (this.isQuotaExceeded(error)) {
          console.warn('Auto-save failed: Storage quota exceeded');
        } else {
          console.error('Auto-save failed:', error);
        }
      }
    }, PERFORMANCE_THRESHOLDS.AUTO_SAVE_DEBOUNCE);
  }

  loadAutoSaved(): { leftText: string; rightText: string } | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.AUTO_SAVE);
      if (!data) return null;

      const autoSaveData = JSON.parse(data) as AutoSaveData;
      return {
        leftText: autoSaveData.leftText,
        rightText: autoSaveData.rightText,
      };
    } catch (error) {
      console.error('Failed to load auto-saved data:', error);
      return null;
    }
  }

  saveSettings(settings: ViewSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  }

  loadSettings(): ViewSettings | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return null;
      return JSON.parse(data) as ViewSettings;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return null;
    }
  }

  saveLastSessionId(id: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_SESSION_ID, id);
    } catch (error) {
      console.error('Failed to save last session ID:', error);
    }
  }

  loadLastSessionId(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.LAST_SESSION_ID);
    } catch (error) {
      console.error('Failed to load last session ID:', error);
      return null;
    }
  }

  clearAutoSave(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTO_SAVE);
    } catch (error) {
      console.error('Failed to clear auto-save:', error);
    }
  }

  getStorageInfo(): { used: number; available: number; percentage: number } {
    try {
      let used = 0;
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length;
        }
      }

      // Most browsers have a 5-10MB limit for localStorage
      const available = 5 * 1024 * 1024; // Assume 5MB
      const percentage = (used / available) * 100;

      return { used, available, percentage };
    } catch (error) {
      console.error('Failed to get storage info:', error);
      return { used: 0, available: 0, percentage: 0 };
    }
  }

  private isQuotaExceeded(error: unknown): boolean {
    return (
      error instanceof DOMException &&
      (error.code === 22 ||
        error.code === 1014 ||
        error.name === 'QuotaExceededError' ||
        error.name === 'NS_ERROR_DOM_QUOTA_REACHED')
    );
  }
}

export default StorageService;
