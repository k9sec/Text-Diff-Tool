import React from 'react';
import type { DiffChunk } from '../types';
import './DiffChunkRenderer.css';

interface DiffChunkRendererProps {
  chunk: DiffChunk;
  index: number;
  showLineNumbers: boolean;
  showWhitespace: boolean;
}

export const DiffChunkRenderer: React.FC<DiffChunkRendererProps> = ({
  chunk,
  index,
  showLineNumbers,
  showWhitespace,
}) => {
  const renderLine = (line: string, lineIndex: number) => {
    let displayLine = line;
    
    if (showWhitespace) {
      displayLine = line.replace(/ /g, '·').replace(/\t/g, '→   ');
    }

    return (
      <div key={lineIndex} className={`diff-line diff-line-${chunk.type}`}>
        {showLineNumbers && (
          <span className="line-number">
            {chunk.type === 'delete' ? chunk.oldStart + lineIndex : chunk.newStart + lineIndex}
          </span>
        )}
        <span className="line-content">{displayLine || ' '}</span>
      </div>
    );
  };

  return (
    <div className={`diff-chunk diff-chunk-${chunk.type}`} data-chunk-index={index}>
      <div className="chunk-header">
        <span className="chunk-type">{chunk.type.toUpperCase()}</span>
        <span className="chunk-info">
          Lines: {chunk.type === 'delete' ? chunk.oldLines : chunk.newLines}
        </span>
      </div>
      <div className="chunk-content">
        {chunk.content.map((line, lineIndex) => renderLine(line, lineIndex))}
      </div>
    </div>
  );
};

export default DiffChunkRenderer;
