import React, { useMemo } from 'react';
import type { InputPanelProps } from '../types';
import { INPUT_LIMITS } from '../types';
import './InputPanel.css';

export const InputPanel: React.FC<InputPanelProps> = ({
  value,
  onChange,
  onClear,
  placeholder,
  side,
  charCount,
  lineCount,
  disabled = false,
}) => {
  const showWarning = useMemo(() => {
    return charCount > INPUT_LIMITS.WARNING_THRESHOLD;
  }, [charCount]);

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    // Allow default paste behavior to preserve formatting
    e.stopPropagation();
  };

  return (
    <div className={`input-panel input-panel-${side}`}>
      <div className="input-panel-header">
        <h3>{side === 'left' ? 'Original Text' : 'Modified Text'}</h3>
        <div className="input-panel-stats">
          <span className="stat">
            Characters: <strong>{charCount.toLocaleString()}</strong>
          </span>
          <span className="stat">
            Lines: <strong>{lineCount.toLocaleString()}</strong>
          </span>
        </div>
        <button
          className="clear-button"
          onClick={onClear}
          disabled={disabled || !value}
          title="Clear text"
        >
          Clear
        </button>
      </div>

      {showWarning && (
        <div className="performance-warning">
          ⚠️ Large text detected ({charCount.toLocaleString()} characters). Performance may be
          affected.
        </div>
      )}

      <textarea
        className="input-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onPaste={handlePaste}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck={false}
      />
    </div>
  );
};

export default InputPanel;
