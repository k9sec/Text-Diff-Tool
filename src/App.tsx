import React, { useMemo, useState } from 'react';
import { DiffProvider, useDiff } from './hooks/DiffContext';
import { InputPanel } from './components/InputPanel';
import { DiffView } from './components/DiffView';
import { StatisticsPanel } from './components/StatisticsPanel';
import { IssueDetectorPanel } from './components/IssueDetectorPanel';
import { SessionManager } from './components/SessionManager';
import { ViewModeSelector } from './components/ViewModeSelector';
import { ExportMenu } from './components/ExportMenu';
import './styles/App.css';

const AppContent: React.FC = () => {
  const { state, dispatch, computeDiff, saveSession, loadSession, deleteSession } = useDiff();
  const [showExportMenu, setShowExportMenu] = useState(false);

  const leftLineCount = useMemo(() => {
    return state.leftText.split('\n').length;
  }, [state.leftText]);

  const rightLineCount = useMemo(() => {
    return state.rightText.split('\n').length;
  }, [state.rightText]);

  const handleComputeDiff = async () => {
    await computeDiff();
  };

  const handleNavigate = (direction: 'next' | 'prev') => {
    dispatch({ type: 'NAVIGATE_CHUNK', payload: direction });
  };

  const handleIssueClick = (issue: any) => {
    dispatch({ type: 'HIGHLIGHT_ISSUE', payload: issue });
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Text Diff Tool</h1>
            <p>在线文本对比工具</p>
          </div>
          <div className="header-actions">
            <ViewModeSelector
              currentMode={state.viewSettings.viewMode}
              onChange={(mode) =>
                dispatch({ type: 'UPDATE_VIEW_SETTINGS', payload: { viewMode: mode } })
              }
            />
            {state.diffResult && (
              <button
                className="export-button"
                onClick={() => setShowExportMenu(true)}
                title="Export results"
              >
                Export
              </button>
            )}
            <button
              className="compute-button"
              onClick={handleComputeDiff}
              disabled={state.isComputing}
            >
              {state.isComputing ? 'Computing...' : 'Compare Texts'}
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="main-content">
          <div className="input-section">
            <InputPanel
              value={state.leftText}
              onChange={(value) => dispatch({ type: 'SET_LEFT_TEXT', payload: value })}
              onClear={() => dispatch({ type: 'SET_LEFT_TEXT', payload: '' })}
              placeholder="Paste or type original text here..."
              side="left"
              charCount={state.leftText.length}
              lineCount={leftLineCount}
            />
            <InputPanel
              value={state.rightText}
              onChange={(value) => dispatch({ type: 'SET_RIGHT_TEXT', payload: value })}
              onClear={() => dispatch({ type: 'SET_RIGHT_TEXT', payload: '' })}
              placeholder="Paste or type modified text here..."
              side="right"
              charCount={state.rightText.length}
              lineCount={rightLineCount}
            />
          </div>

          {state.diffResult && (
            <div className="diff-section">
              <DiffView
                diffResult={state.diffResult}
                viewMode={state.viewSettings.viewMode}
                diffLevel={state.viewSettings.diffLevel}
                showLineNumbers={state.viewSettings.showLineNumbers}
                showWhitespace={state.viewSettings.showWhitespace}
                onNavigate={handleNavigate}
                currentChunkIndex={state.currentChunkIndex}
              />
            </div>
          )}
        </div>

        {state.diffResult && (
          <aside className="sidebar">
            <StatisticsPanel statistics={state.diffResult.statistics} />
            <IssueDetectorPanel
              issues={state.diffResult.issues}
              onIssueClick={handleIssueClick}
            />
            <SessionManager
              sessions={state.sessions}
              currentSessionId={state.currentSessionId}
              onSave={saveSession}
              onLoad={loadSession}
              onDelete={deleteSession}
            />
          </aside>
        )}
      </main>

      {state.notification && (
        <div className={`notification notification-${state.notification.type}`}>
          {state.notification.message}
          <button onClick={() => dispatch({ type: 'CLEAR_NOTIFICATION' })}>×</button>
        </div>
      )}

      {showExportMenu && (
        <ExportMenu diffResult={state.diffResult} onClose={() => setShowExportMenu(false)} />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <DiffProvider>
      <AppContent />
    </DiffProvider>
  );
};

export default App;
