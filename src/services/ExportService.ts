import type { IExportService, DiffResult, ExportOptions } from '../types';

export class ExportService implements IExportService {
  exportToHTML(diffResult: DiffResult, options: ExportOptions): string {
    const { chunks, statistics, issues } = diffResult;
    const { includeStatistics, includeIssues } = options;

    let html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Text Diff Report</title>
  <style>
    body {
      font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
      margin: 20px;
      background-color: #f5f5f5;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h1 {
      color: #333;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
    }
    h2 {
      color: #555;
      margin-top: 30px;
    }
    .diff-chunk {
      margin: 10px 0;
      border: 1px solid #ddd;
      border-radius: 4px;
      overflow: hidden;
    }
    .diff-line {
      padding: 2px 10px;
      font-size: 14px;
      line-height: 1.5;
    }
    .diff-insert {
      background-color: #d4edda;
      color: #155724;
    }
    .diff-delete {
      background-color: #f8d7da;
      color: #721c24;
    }
    .diff-modify {
      background-color: #fff3cd;
      color: #856404;
    }
    .statistics {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin: 20px 0;
    }
    .stat-card {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 6px;
      border-left: 4px solid #667eea;
    }
    .stat-label {
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
    }
    .stat-value {
      font-size: 24px;
      font-weight: bold;
      color: #333;
      margin-top: 5px;
    }
    .issues {
      margin: 20px 0;
    }
    .issue {
      padding: 10px;
      margin: 5px 0;
      border-radius: 4px;
      border-left: 4px solid #ffc107;
      background: #fff3cd;
    }
    .issue.warning {
      border-left-color: #ff9800;
      background: #ffe0b2;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Text Diff Report</h1>
    <p>Generated on ${new Date().toLocaleString('zh-CN')}</p>
`;

    if (includeStatistics) {
      html += `
    <h2>Statistics</h2>
    <div class="statistics">
      <div class="stat-card">
        <div class="stat-label">Total Characters (Old)</div>
        <div class="stat-value">${statistics.totalChars.old}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Characters (New)</div>
        <div class="stat-value">${statistics.totalChars.new}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Lines (Old)</div>
        <div class="stat-value">${statistics.totalLines.old}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Lines (New)</div>
        <div class="stat-value">${statistics.totalLines.new}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Lines Added</div>
        <div class="stat-value">${statistics.changes.linesAdded}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Lines Deleted</div>
        <div class="stat-value">${statistics.changes.linesDeleted}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Lines Modified</div>
        <div class="stat-value">${statistics.changes.linesModified}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Similarity</div>
        <div class="stat-value">${statistics.similarity.toFixed(1)}%</div>
      </div>
    </div>
`;
    }

    if (includeIssues && issues.length > 0) {
      html += `
    <h2>Detected Issues</h2>
    <div class="issues">
`;
      issues.forEach((issue) => {
        html += `
      <div class="issue ${issue.severity}">
        <strong>${issue.type}</strong> at Line ${issue.line}, Column ${issue.column}: ${this.escapeHtml(issue.message)}
      </div>
`;
      });
      html += `
    </div>
`;
    }

    html += `
    <h2>Differences</h2>
`;

    if (chunks.length === 0) {
      html += `<p>No differences found.</p>`;
    } else {
      chunks.forEach((chunk, index) => {
        html += `
    <div class="diff-chunk">
      <div class="diff-line diff-${chunk.type}">
        <strong>Chunk ${index + 1} (${chunk.type})</strong>
      </div>
`;
        chunk.content.forEach((line) => {
          html += `      <div class="diff-line diff-${chunk.type}">${this.escapeHtml(line)}</div>\n`;
        });
        html += `    </div>\n`;
      });
    }

    html += `
  </div>
</body>
</html>`;

    return html;
  }

  exportToJSON(diffResult: DiffResult, options: ExportOptions): string {
    const { includeStatistics, includeIssues } = options;

    const exportData: Record<string, unknown> = {
      exportDate: new Date().toISOString(),
      chunks: diffResult.chunks,
    };

    if (includeStatistics) {
      exportData.statistics = diffResult.statistics;
    }

    if (includeIssues) {
      exportData.issues = diffResult.issues;
    }

    return JSON.stringify(exportData, null, 2);
  }

  exportToText(diffResult: DiffResult, options: ExportOptions): string {
    const { chunks, statistics, issues } = diffResult;
    const { includeStatistics, includeIssues } = options;

    let text = 'TEXT DIFF REPORT\n';
    text += '='.repeat(80) + '\n';
    text += `Generated: ${new Date().toLocaleString('zh-CN')}\n\n`;

    if (includeStatistics) {
      text += 'STATISTICS\n';
      text += '-'.repeat(80) + '\n';
      text += `Total Characters: ${statistics.totalChars.old} → ${statistics.totalChars.new}\n`;
      text += `Total Lines: ${statistics.totalLines.old} → ${statistics.totalLines.new}\n`;
      text += `Total Words: ${statistics.totalWords.old} → ${statistics.totalWords.new}\n`;
      text += `Lines Added: ${statistics.changes.linesAdded}\n`;
      text += `Lines Deleted: ${statistics.changes.linesDeleted}\n`;
      text += `Lines Modified: ${statistics.changes.linesModified}\n`;
      text += `Similarity: ${statistics.similarity.toFixed(1)}%\n\n`;
    }

    if (includeIssues && issues.length > 0) {
      text += 'DETECTED ISSUES\n';
      text += '-'.repeat(80) + '\n';
      issues.forEach((issue) => {
        text += `[${issue.severity.toUpperCase()}] ${issue.type} at Line ${issue.line}, Column ${issue.column}\n`;
        text += `  ${issue.message}\n`;
      });
      text += '\n';
    }

    text += 'DIFFERENCES\n';
    text += '-'.repeat(80) + '\n';

    if (chunks.length === 0) {
      text += 'No differences found.\n';
    } else {
      chunks.forEach((chunk, index) => {
        text += `\nChunk ${index + 1} [${chunk.type.toUpperCase()}]\n`;
        chunk.content.forEach((line) => {
          const prefix = chunk.type === 'insert' ? '+ ' : chunk.type === 'delete' ? '- ' : '  ';
          text += `${prefix}${line}\n`;
        });
      });
    }

    return text;
  }

  downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

export default ExportService;
