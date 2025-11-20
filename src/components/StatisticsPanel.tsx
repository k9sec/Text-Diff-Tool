import React from 'react';
import type { StatisticsPanelProps } from '../types';
import './StatisticsPanel.css';

export const StatisticsPanel: React.FC<StatisticsPanelProps> = ({
  statistics,
  onStatClick,
}) => {
  const statItems = [
    {
      label: 'Characters (Old)',
      value: statistics.totalChars.old.toLocaleString(),
      type: 'chars-old',
    },
    {
      label: 'Characters (New)',
      value: statistics.totalChars.new.toLocaleString(),
      type: 'chars-new',
    },
    {
      label: 'Lines (Old)',
      value: statistics.totalLines.old.toLocaleString(),
      type: 'lines-old',
    },
    {
      label: 'Lines (New)',
      value: statistics.totalLines.new.toLocaleString(),
      type: 'lines-new',
    },
    {
      label: 'Words (Old)',
      value: statistics.totalWords.old.toLocaleString(),
      type: 'words-old',
    },
    {
      label: 'Words (New)',
      value: statistics.totalWords.new.toLocaleString(),
      type: 'words-new',
    },
    {
      label: 'Lines Added',
      value: statistics.changes.linesAdded.toLocaleString(),
      type: 'added',
      color: 'green',
    },
    {
      label: 'Lines Deleted',
      value: statistics.changes.linesDeleted.toLocaleString(),
      type: 'deleted',
      color: 'red',
    },
    {
      label: 'Lines Modified',
      value: statistics.changes.linesModified.toLocaleString(),
      type: 'modified',
      color: 'orange',
    },
    {
      label: 'Chars Added',
      value: statistics.changes.charsAdded.toLocaleString(),
      type: 'chars-added',
      color: 'green',
    },
    {
      label: 'Chars Deleted',
      value: statistics.changes.charsDeleted.toLocaleString(),
      type: 'chars-deleted',
      color: 'red',
    },
    {
      label: 'Similarity',
      value: `${statistics.similarity.toFixed(1)}%`,
      type: 'similarity',
      color: 'blue',
    },
  ];

  return (
    <div className="statistics-panel">
      <h3 className="panel-title">Statistics</h3>
      <div className="stats-grid">
        {statItems.map((item) => (
          <div
            key={item.type}
            className={`stat-card ${item.color ? `stat-${item.color}` : ''} ${
              onStatClick ? 'clickable' : ''
            }`}
            onClick={() => onStatClick?.(item.type)}
          >
            <div className="stat-label">{item.label}</div>
            <div className="stat-value">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatisticsPanel;
