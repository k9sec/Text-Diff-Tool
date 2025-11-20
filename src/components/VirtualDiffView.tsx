import React from 'react';
import { FixedSizeList as List } from 'react-window';
import type { DiffChunk } from '../types';
import { DiffChunkRenderer } from './DiffChunkRenderer';
import './VirtualDiffView.css';

interface VirtualDiffViewProps {
  chunks: DiffChunk[];
  height: number;
  itemHeight: number;
  showLineNumbers: boolean;
  showWhitespace: boolean;
}

export const VirtualDiffView: React.FC<VirtualDiffViewProps> = ({
  chunks,
  height,
  itemHeight,
  showLineNumbers,
  showWhitespace,
}) => {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      <DiffChunkRenderer
        chunk={chunks[index]}
        index={index}
        showLineNumbers={showLineNumbers}
        showWhitespace={showWhitespace}
      />
    </div>
  );

  return (
    <div className="virtual-diff-view">
      <List
        height={height}
        itemCount={chunks.length}
        itemSize={itemHeight}
        width="100%"
        className="virtual-list"
      >
        {Row}
      </List>
    </div>
  );
};

export default VirtualDiffView;
