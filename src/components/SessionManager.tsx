import React, { useState } from 'react';
import type { SessionManagerProps } from '../types';
import './SessionManager.css';

export const SessionManager: React.FC<SessionManagerProps> = ({
  sessions,
  currentSessionId,
  onSave,
  onLoad,
  onDelete,
}) => {
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [sessionName, setSessionName] = useState('');

  const handleSave = () => {
    if (sessionName.trim()) {
      onSave(sessionName.trim());
      setSessionName('');
      setShowSaveDialog(false);
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="session-manager">
      <div className="session-header">
        <h3 className="panel-title">Sessions</h3>
        <button className="save-session-button" onClick={() => setShowSaveDialog(true)}>
          + Save Current
        </button>
      </div>

      {showSaveDialog && (
        <div className="save-dialog">
          <input
            type="text"
            className="session-name-input"
            placeholder="Enter session name..."
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
          />
          <div className="dialog-buttons">
            <button className="dialog-button save" onClick={handleSave}>
              Save
            </button>
            <button
              className="dialog-button cancel"
              onClick={() => {
                setShowSaveDialog(false);
                setSessionName('');
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {sessions.length === 0 ? (
        <div className="no-sessions">
          <p>No saved sessions</p>
          <p className="hint">Save your current comparison to access it later</p>
        </div>
      ) : (
        <div className="sessions-list">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={`session-item ${currentSessionId === session.id ? 'active' : ''}`}
            >
              <div className="session-info" onClick={() => onLoad(session.id)}>
                <div className="session-name">{session.name}</div>
                <div className="session-date">{formatDate(session.timestamp)}</div>
                <div className="session-preview">
                  <span className="preview-label">Left:</span>
                  <span className="preview-text">
                    {session.leftText.substring(0, 30)}
                    {session.leftText.length > 30 ? '...' : ''}
                  </span>
                </div>
              </div>
              <button
                className="delete-session-button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Delete session "${session.name}"?`)) {
                    onDelete(session.id);
                  }
                }}
                title="Delete session"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SessionManager;
