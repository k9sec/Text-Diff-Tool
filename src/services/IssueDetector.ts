import type { IIssueDetector, DetectedIssue } from '../types';

export class IssueDetector implements IIssueDetector {
  detectIssues(text: string, _side: 'left' | 'right'): DetectedIssue[] {
    const issues: DetectedIssue[] = [];

    issues.push(...this.detectTrailingSpaces(text));
    issues.push(...this.detectMixedLineEndings(text));
    issues.push(...this.detectMixedIndentation(text));
    issues.push(...this.detectInvisibleUnicode(text));

    return issues;
  }

  detectTrailingSpaces(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const lines = text.split('\n');

    lines.forEach((line, index) => {
      if (line.length > 0 && line !== line.trimEnd()) {
        const trailingSpaceCount = line.length - line.trimEnd().length;
        issues.push({
          type: 'trailing-space',
          line: index + 1,
          column: line.trimEnd().length + 1,
          message: `Line has ${trailingSpaceCount} trailing whitespace character(s)`,
          severity: 'info',
        });
      }
    });

    return issues;
  }

  detectMixedLineEndings(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    
    const hasCRLF = text.includes('\r\n');
    const hasCR = /\r(?!\n)/.test(text);
    const hasLF = /(?<!\r)\n/.test(text);

    const endingTypes = [
      hasCRLF && 'CRLF (\\r\\n)',
      hasCR && 'CR (\\r)',
      hasLF && 'LF (\\n)',
    ].filter(Boolean);

    if (endingTypes.length > 1) {
      issues.push({
        type: 'mixed-line-endings',
        line: 1,
        column: 1,
        message: `Mixed line endings detected: ${endingTypes.join(', ')}`,
        severity: 'warning',
      });
    }

    return issues;
  }

  detectMixedIndentation(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const lines = text.split('\n');
    let hasSpaceIndent = false;
    let hasTabIndent = false;

    lines.forEach((line, index) => {
      const leadingWhitespace = line.match(/^[\t ]+/);
      
      if (leadingWhitespace) {
        const ws = leadingWhitespace[0];
        const hasTab = ws.includes('\t');
        const hasSpace = ws.includes(' ');

        if (hasTab) hasTabIndent = true;
        if (hasSpace) hasSpaceIndent = true;

        // Mixed on same line
        if (hasTab && hasSpace) {
          issues.push({
            type: 'mixed-indentation',
            line: index + 1,
            column: 1,
            message: `Line has mixed tabs and spaces in indentation`,
            severity: 'warning',
          });
        }
      }
    });

    // Mixed across file but not on same line
    if (hasSpaceIndent && hasTabIndent && issues.length === 0) {
      issues.push({
        type: 'mixed-indentation',
        line: 1,
        column: 1,
        message: `File uses both tabs and spaces for indentation across different lines`,
        severity: 'info',
      });
    }

    return issues;
  }

  detectInvisibleUnicode(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const lines = text.split('\n');

    // Common invisible Unicode characters
    const invisiblePatterns = [
      { regex: /\u200B/g, name: 'Zero Width Space', code: '200B' },
      { regex: /\u200C/g, name: 'Zero Width Non-Joiner', code: '200C' },
      { regex: /\u200D/g, name: 'Zero Width Joiner', code: '200D' },
      { regex: /\uFEFF/g, name: 'Zero Width No-Break Space (BOM)', code: 'FEFF' },
      { regex: /\u00AD/g, name: 'Soft Hyphen', code: '00AD' },
      { regex: /\u2060/g, name: 'Word Joiner', code: '2060' },
    ];

    lines.forEach((line, lineIndex) => {
      invisiblePatterns.forEach(({ regex, name, code }) => {
        const matches = [...line.matchAll(regex)];
        matches.forEach((match) => {
          issues.push({
            type: 'invisible-unicode',
            line: lineIndex + 1,
            column: match.index! + 1,
            message: `Invisible Unicode character detected: ${name} (U+${code})`,
            severity: 'warning',
          });
        });
      });
    });

    return issues;
  }
}

export default IssueDetector;
