import React from 'react';
import type { DiffViewProps } from '../types';
import { DiffChunkRenderer } from './DiffChunkRenderer';
import './DiffView.css';

export const DiffView: React.FC<DiffViewProps> = ({
  diffResult,
  viewMode,
  diffLevel,
  showLineNumbers,
  showWhitespace,
  onNavigate,
  currentChunkIndex,
}) => {
  const { chunks } = diffResult;

  if (chunks.length === 0) {
    return (
      <div className="diff-view-empty">
        <p>No differences found. The texts are identical.</p>
      </div>
    );
  }

  return (
    <div className={`diff-view diff-view-${viewMode}`}>
      <div className="diff-view-header">
        <div className="diff-view-info">
          <span>
            Showing {chunks.length} change{chunks.length !== 1 ? 's' : ''}
          </span>
          <span className="diff-level-badge">{diffLevel} level</span>
        </div>
        <div className="diff-navigation">
          <button
            className="nav-button"
            onClick={() => onNavigate('prev')}
            disabled={currentChunkIndex === 0}
            title="Previous change (P)"
          >
            ← Prev
          </button>
          <span className="nav-indicator">
            {currentChunkIndex + 1} / {chunks.length}
          </span>
          <button
            className="nav-button"
            onClick={() => onNavigate('next')}
            disabled={currentChunkIndex === chunks.length - 1}
            title="Next change (N)"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="diff-view-content">
        {chunks.map((chunk, index) => (
          <DiffChunkRenderer
            key={index}
            chunk={chunk}
            index={index}
            showLineNumbers={showLineNumbers}
            showWhitespace={showWhitespace}
          />
        ))}
      </div>
    </div>
  );
};

export default DiffView;
