import DiffMatchPatch from 'diff-match-patch';
import type {
  IDiffEngine,
  DiffResult,
  DiffOptions,
  DiffChunk,
  DiffStatistics,
  DetectedIssue,
  DiffType,
  CharacterDiff,
} from '../types';

export class DiffEngine implements IDiffEngine {
  private dmp: DiffMatchPatch;

  constructor() {
    this.dmp = new DiffMatchPatch();
  }

  async computeDiff(
    oldText: string,
    newText: string,
    options?: DiffOptions
  ): Promise<DiffResult> {
    // Handle empty or identical texts
    if (oldText === newText) {
      return {
        chunks: [],
        statistics: this.computeStatistics(oldText, newText, []),
        issues: [],
      };
    }

    const chunks = await this.computeChunks(oldText, newText, options);
    const statistics = this.computeStatistics(oldText, newText, chunks);
    const issues = [
      ...this.detectIssues(oldText, 'left'),
      ...this.detectIssues(newText, 'right'),
    ];

    return {
      chunks,
      statistics,
      issues,
    };
  }

  private async computeChunks(
    oldText: string,
    newText: string,
    options?: DiffOptions
  ): Promise<DiffChunk[]> {
    const diffLevel = options?.diffLevel || 'line';

    if (diffLevel === 'line') {
      return this.computeLineDiff(oldText, newText);
    } else {
      return this.computeCharacterDiff(oldText, newText);
    }
  }

  private computeLineDiff(oldText: string, newText: string): DiffChunk[] {
    const diffs = this.dmp.diff_main(oldText, newText);
    this.dmp.diff_cleanupSemantic(diffs);

    const chunks: DiffChunk[] = [];
    let oldLineNum = 0;
    let newLineNum = 0;
    let currentChunk: Partial<DiffChunk> | null = null;

    for (const [operation, text] of diffs) {
      const lines = text.split('\n');
      const lineCount = lines.length - (text.endsWith('\n') ? 1 : 0);

      if (operation === DiffMatchPatch.DIFF_EQUAL) {
        if (currentChunk) {
          chunks.push(currentChunk as DiffChunk);
          currentChunk = null;
        }
        oldLineNum += lineCount;
        newLineNum += lineCount;
      } else if (operation === DiffMatchPatch.DIFF_DELETE) {
        if (!currentChunk) {
          currentChunk = {
            type: 'delete' as DiffType,
            oldStart: oldLineNum,
            oldLines: 0,
            newStart: newLineNum,
            newLines: 0,
            content: [],
          };
        }
        currentChunk.oldLines = (currentChunk.oldLines || 0) + lineCount;
        currentChunk.content = [...(currentChunk.content || []), ...lines.filter((l) => l)];
        oldLineNum += lineCount;
      } else if (operation === DiffMatchPatch.DIFF_INSERT) {
        if (!currentChunk) {
          currentChunk = {
            type: 'insert' as DiffType,
            oldStart: oldLineNum,
            oldLines: 0,
            newStart: newLineNum,
            newLines: 0,
            content: [],
          };
        } else if (currentChunk.type === 'delete') {
          currentChunk.type = 'modify';
        }
        currentChunk.newLines = (currentChunk.newLines || 0) + lineCount;
        currentChunk.content = [...(currentChunk.content || []), ...lines.filter((l) => l)];
        newLineNum += lineCount;
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk as DiffChunk);
    }

    return chunks;
  }

  private computeCharacterDiff(oldText: string, newText: string): DiffChunk[] {
    const diffs = this.dmp.diff_main(oldText, newText);
    this.dmp.diff_cleanupSemantic(diffs);

    const chunks: DiffChunk[] = [];
    let position = 0;

    for (const [operation, text] of diffs) {
      const characterDiffs: CharacterDiff[] = [];
      
      for (let i = 0; i < text.length; i++) {
        characterDiffs.push({
          type: operation === DiffMatchPatch.DIFF_EQUAL ? 'equal' :
                operation === DiffMatchPatch.DIFF_INSERT ? 'insert' : 'delete',
          value: text[i],
          position: position + i,
        });
      }

      if (operation !== DiffMatchPatch.DIFF_EQUAL) {
        chunks.push({
          type: operation === DiffMatchPatch.DIFF_INSERT ? 'insert' : 'delete',
          oldStart: position,
          oldLines: operation === DiffMatchPatch.DIFF_DELETE ? 1 : 0,
          newStart: position,
          newLines: operation === DiffMatchPatch.DIFF_INSERT ? 1 : 0,
          content: [text],
          characterDiffs,
        });
      }

      position += text.length;
    }

    return chunks;
  }

  computeStatistics(
    oldText: string,
    newText: string,
    chunks: DiffChunk[]
  ): DiffStatistics {
    const oldLines = oldText.split('\n');
    const newLines = newText.split('\n');

    const oldWords = this.countWords(oldText);
    const newWords = this.countWords(newText);

    let linesAdded = 0;
    let linesDeleted = 0;
    let linesModified = 0;
    let charsAdded = 0;
    let charsDeleted = 0;

    for (const chunk of chunks) {
      if (chunk.type === 'insert') {
        linesAdded += chunk.newLines;
        charsAdded += chunk.content.join('').length;
      } else if (chunk.type === 'delete') {
        linesDeleted += chunk.oldLines;
        charsDeleted += chunk.content.join('').length;
      } else if (chunk.type === 'modify') {
        linesModified += Math.max(chunk.oldLines, chunk.newLines);
        charsAdded += chunk.content.join('').length;
        charsDeleted += chunk.content.join('').length;
      }
    }

    const similarity = this.calculateSimilarity(oldText, newText);

    return {
      totalChars: {
        old: oldText.length,
        new: newText.length,
      },
      totalLines: {
        old: oldLines.length,
        new: newLines.length,
      },
      totalWords: {
        old: oldWords,
        new: newWords,
      },
      changes: {
        linesAdded,
        linesDeleted,
        linesModified,
        charsAdded,
        charsDeleted,
      },
      similarity,
    };
  }

  private countWords(text: string): number {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  }

  private calculateSimilarity(oldText: string, newText: string): number {
    if (oldText === newText) return 100;
    if (!oldText || !newText) return 0;

    const diffs = this.dmp.diff_main(oldText, newText);
    const levenshtein = this.dmp.diff_levenshtein(diffs);
    const maxLength = Math.max(oldText.length, newText.length);
    
    return Math.round(((maxLength - levenshtein) / maxLength) * 100);
  }

  detectIssues(text: string, _side: 'left' | 'right'): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    
    // Detect trailing spaces
    issues.push(...this.detectTrailingSpaces(text));
    
    // Detect mixed line endings
    issues.push(...this.detectMixedLineEndings(text));
    
    // Detect mixed indentation
    issues.push(...this.detectMixedIndentation(text));
    
    // Detect invisible Unicode
    issues.push(...this.detectInvisibleUnicode(text));

    return issues;
  }

  private detectTrailingSpaces(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const lines = text.split('\n');

    lines.forEach((line, index) => {
      if (line.length > 0 && line !== line.trimEnd()) {
        issues.push({
          type: 'trailing-space',
          line: index + 1,
          column: line.trimEnd().length + 1,
          message: `Line has trailing whitespace`,
          severity: 'info',
        });
      }
    });

    return issues;
  }

  private detectMixedLineEndings(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const hasCRLF = text.includes('\r\n');
    const hasCR = text.includes('\r') && !text.includes('\r\n');
    const hasLF = text.includes('\n') && !text.includes('\r\n');

    const count = [hasCRLF, hasCR, hasLF].filter(Boolean).length;

    if (count > 1) {
      issues.push({
        type: 'mixed-line-endings',
        line: 1,
        column: 1,
        message: `Mixed line endings detected (CRLF: ${hasCRLF}, CR: ${hasCR}, LF: ${hasLF})`,
        severity: 'warning',
      });
    }

    return issues;
  }

  private detectMixedIndentation(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const lines = text.split('\n');
    let hasSpaces = false;
    let hasTabs = false;

    lines.forEach((line, index) => {
      const leadingWhitespace = line.match(/^[\t ]+/);
      if (leadingWhitespace) {
        const ws = leadingWhitespace[0];
        if (ws.includes('\t')) hasTabs = true;
        if (ws.includes(' ')) hasSpaces = true;

        if (ws.includes('\t') && ws.includes(' ')) {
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

    if (hasSpaces && hasTabs && issues.length === 0) {
      issues.push({
        type: 'mixed-indentation',
        line: 1,
        column: 1,
        message: `File uses both tabs and spaces for indentation`,
        severity: 'info',
      });
    }

    return issues;
  }

  private detectInvisibleUnicode(text: string): DetectedIssue[] {
    const issues: DetectedIssue[] = [];
    const lines = text.split('\n');

    // Zero-width characters and other invisible Unicode
    const invisibleChars = /[\u200B-\u200D\uFEFF\u00AD\u2060]/g;

    lines.forEach((line, lineIndex) => {
      let match;
      while ((match = invisibleChars.exec(line)) !== null) {
        issues.push({
          type: 'invisible-unicode',
          line: lineIndex + 1,
          column: match.index + 1,
          message: `Invisible Unicode character detected (U+${match[0].charCodeAt(0).toString(16).toUpperCase()})`,
          severity: 'warning',
        });
      }
    });

    return issues;
  }
}

export default DiffEngine;
