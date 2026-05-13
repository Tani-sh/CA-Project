import { useState, useRef, useEffect } from 'react';
import { CASES } from './data/cases';
import { sendMessage } from './services/ai';
import HomeView from './components/HomeView';
import VivaSessionView from './components/VivaSessionView';
import ScoreReportView from './components/ScoreReportView';
import './index.css';

function App() {
  const [view, setView] = useState('home');
  const [selectedCase, setSelectedCase] = useState(null);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('ca_viva_api_key') || '');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [currentRound, setCurrentRound] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hintUsedThisRound, setHintUsedThisRound] = useState(false);
  const [scoreReport, setScoreReport] = useState(null);
  const [error, setError] = useState(null);

  // Persist API key in localStorage
  const saveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('ca_viva_api_key', key);
  };

  const startViva = async (caseData) => {
    setSelectedCase(caseData);
    setConversationHistory([]);
    setCurrentRound(1);
    setScoreReport(null);
    setError(null);
    setHintUsedThisRound(false);
    setView('viva');

    // Automatically send the first message to kick off Round 1
    setIsLoading(true);
    try {
      const result = await sendMessage({
        apiKey,
        selectedCase: caseData,
        conversationHistory: [],
        currentRound: 1,
        userMessage: 'I have read the case. Please begin the viva.',
        isStuckHint: false,
      });

      if (result.type === 'message') {
        setConversationHistory(result.fullHistory);
        // Don't increment round — student hasn't answered yet
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async (answerText) => {
    if (!answerText.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      const result = await sendMessage({
        apiKey,
        selectedCase,
        conversationHistory,
        currentRound,
        userMessage: answerText,
        isStuckHint: false,
      });

      if (result.type === 'report') {
        // AI returned final score report — add history entry and go to report view
        setConversationHistory(result.updatedHistory);
        setScoreReport(result.report);
        setView('report');
      } else {
        setConversationHistory(result.fullHistory);
        setCurrentRound((r) => r + 1);
        setHintUsedThisRound(false);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const requestHint = async () => {
    if (isLoading || hintUsedThisRound) return;
    setIsLoading(true);
    setError(null);

    try {
      const result = await sendMessage({
        apiKey,
        selectedCase,
        conversationHistory,
        currentRound,
        userMessage: 'I need a hint for this question.',
        isStuckHint: true,
      });

      if (result.type === 'message') {
        setConversationHistory(result.fullHistory);
        setHintUsedThisRound(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const goHome = () => {
    setView('home');
    setSelectedCase(null);
    setConversationHistory([]);
    setCurrentRound(1);
    setScoreReport(null);
    setError(null);
  };

  const redoCase = () => {
    if (selectedCase) {
      startViva(selectedCase);
    }
  };

  return (
    <>
      {view === 'home' && (
        <HomeView
          cases={CASES}
          apiKey={apiKey}
          onSaveApiKey={saveApiKey}
          onStartViva={startViva}
        />
      )}
      {view === 'viva' && (
        <VivaSessionView
          selectedCase={selectedCase}
          conversationHistory={conversationHistory}
          currentRound={currentRound}
          isLoading={isLoading}
          hintUsedThisRound={hintUsedThisRound}
          error={error}
          onSubmitAnswer={submitAnswer}
          onRequestHint={requestHint}
          onGoHome={goHome}
        />
      )}
      {view === 'report' && (
        <ScoreReportView
          scoreReport={scoreReport}
          selectedCase={selectedCase}
          onTryAnotherCase={goHome}
          onRedoCase={redoCase}
        />
      )}
    </>
  );
}

export default App;
