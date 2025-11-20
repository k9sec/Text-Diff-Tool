import React from 'react';
import type { ViewMode } from '../types';
import './ViewModeSelector.css';

interface ViewModeSelectorProps {
  currentMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ViewModeSelector: React.FC<ViewModeSelectorProps> = ({ currentMode, onChange }) => {
  const modes: { value: ViewMode; label: string; icon: string }[] = [
    { value: 'side-by-side', label: 'Side by Side', icon: '⫿' },
    { value: 'unified', label: 'Unified', icon: '☰' },
    { value: 'split', label: 'Split', icon: '⬌' },
  ];

  return (
    <div className="view-mode-selector">
      <span className="selector-label">View:</span>
      <div className="mode-buttons">
        {modes.map((mode) => (
          <button
            key={mode.value}
            className={`mode-button ${currentMode === mode.value ? 'active' : ''}`}
            onClick={() => onChange(mode.value)}
            title={mode.label}
          >
            <span className="mode-icon">{mode.icon}</span>
            <span className="mode-label">{mode.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ViewModeSelector;
