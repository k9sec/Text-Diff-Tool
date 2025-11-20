import React, { useState } from 'react';
import type { DiffResult, ExportOptions } from '../types';
import { ExportService } from '../services/ExportService';
import './ExportMenu.css';

interface ExportMenuProps {
  diffResult: DiffResult | null;
  onClose: () => void;
}

export const ExportMenu: React.FC<ExportMenuProps> = ({ diffResult, onClose }) => {
  const [format, setFormat] = useState<'html' | 'json' | 'text'>('html');
  const [includeStatistics, setIncludeStatistics] = useState(true);
  const [includeIssues, setIncludeIssues] = useState(true);

  const exportService = new ExportService();

  const handleExport = () => {
    if (!diffResult) return;

    const options: ExportOptions = {
      format,
      includeStatistics,
      includeIssues,
    };

    let content: string;
    let filename: string;
    let mimeType: string;

    switch (format) {
      case 'html':
        content = exportService.exportToHTML(diffResult, options);
        filename = `diff-report-${Date.now()}.html`;
        mimeType = 'text/html';
        break;
      case 'json':
        content = exportService.exportToJSON(diffResult, options);
        filename = `diff-report-${Date.now()}.json`;
        mimeType = 'application/json';
        break;
      case 'text':
        content = exportService.exportToText(diffResult, options);
        filename = `diff-report-${Date.now()}.txt`;
        mimeType = 'text/plain';
        break;
    }

    exportService.downloadFile(content, filename, mimeType);
    onClose();
  };

  return (
    <div className="export-menu-overlay" onClick={onClose}>
      <div className="export-menu" onClick={(e) => e.stopPropagation()}>
        <div className="export-header">
          <h3>Export Diff Report</h3>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="export-body">
          <div className="export-section">
            <label className="section-label">Format</label>
            <div className="format-options">
              <button
                className={`format-button ${format === 'html' ? 'active' : ''}`}
                onClick={() => setFormat('html')}
              >
                <span className="format-icon">🌐</span>
                <span className="format-name">HTML</span>
                <span className="format-desc">Styled web page</span>
              </button>
              <button
                className={`format-button ${format === 'json' ? 'active' : ''}`}
                onClick={() => setFormat('json')}
              >
                <span className="format-icon">📋</span>
                <span className="format-name">JSON</span>
                <span className="format-desc">Structured data</span>
              </button>
              <button
                className={`format-button ${format === 'text' ? 'active' : ''}`}
                onClick={() => setFormat('text')}
              >
                <span className="format-icon">📄</span>
                <span className="format-name">Text</span>
                <span className="format-desc">Plain text with +/-</span>
              </button>
            </div>
          </div>

          <div className="export-section">
            <label className="section-label">Include</label>
            <div className="checkbox-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={includeStatistics}
                  onChange={(e) => setIncludeStatistics(e.target.checked)}
                />
                <span>Statistics</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={includeIssues}
                  onChange={(e) => setIncludeIssues(e.target.checked)}
                />
                <span>Detected Issues</span>
              </label>
            </div>
          </div>
        </div>

        <div className="export-footer">
          <button className="export-action-button cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="export-action-button export"
            onClick={handleExport}
            disabled={!diffResult}
          >
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportMenu;
