import React, { useMemo } from 'react';
import type { IssueDetectorPanelProps } from '../types';
import './IssueDetectorPanel.css';

export const IssueDetectorPanel: React.FC<IssueDetectorPanelProps> = ({
  issues,
  onIssueClick,
}) => {
  const issuesByType = useMemo(() => {
    const grouped: Record<string, typeof issues> = {};
    issues.forEach((issue) => {
      if (!grouped[issue.type]) {
        grouped[issue.type] = [];
      }
      grouped[issue.type].push(issue);
    });
    return grouped;
  }, [issues]);

  const issueTypeLabels: Record<string, string> = {
    'trailing-space': 'Trailing Spaces',
    'mixed-line-endings': 'Mixed Line Endings',
    'mixed-indentation': 'Mixed Indentation',
    'invisible-unicode': 'Invisible Unicode',
  };

  if (issues.length === 0) {
    return (
      <div className="issue-detector-panel">
        <h3 className="panel-title">Issues</h3>
        <div className="no-issues">
          <span className="check-icon">✓</span>
          <p>No issues detected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="issue-detector-panel">
      <h3 className="panel-title">
        Issues <span className="issue-count">{issues.length}</span>
      </h3>

      <div className="issue-summary">
        {Object.entries(issuesByType).map(([type, typeIssues]) => (
          <div key={type} className="issue-type-summary">
            <span className="issue-type-label">{issueTypeLabels[type] || type}</span>
            <span className="issue-type-count">{typeIssues.length}</span>
          </div>
        ))}
      </div>

      <div className="issues-list">
        {issues.map((issue, index) => (
          <div
            key={index}
            className={`issue-item issue-${issue.severity}`}
            onClick={() => onIssueClick(issue)}
          >
            <div className="issue-header">
              <span className={`issue-badge issue-badge-${issue.severity}`}>
                {issue.severity}
              </span>
              <span className="issue-type">{issueTypeLabels[issue.type] || issue.type}</span>
            </div>
            <div className="issue-location">
              Line {issue.line}, Column {issue.column}
            </div>
            <div className="issue-message">{issue.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IssueDetectorPanel;
