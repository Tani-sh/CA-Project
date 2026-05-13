import { useState, useRef, useEffect } from 'react';

const ROUND_SUBJECTS = ['Audit', 'Financial Reporting', 'Direct Tax', 'Indirect Tax', 'Financial Management'];

function MessageBubble({ message, isFirst }) {
  const isExaminer = message.role === 'assistant';

  if (isExaminer) {
    return (
      <div className={`flex items-start gap-3 ${isFirst ? '' : 'fade-in'}`}>
        {/* Examiner avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B2A4A] flex items-center justify-center mt-0.5">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div className="flex flex-col gap-1 max-w-[80%]">
          <span className="text-xs font-semibold text-[#6B6458]">Examiner</span>
          <div className="bg-[#1B2A4A] text-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
            <p className="text-sm leading-relaxed font-examiner whitespace-pre-wrap">{message.content}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 justify-end fade-in">
      <div className="flex flex-col gap-1 items-end max-w-[80%]">
        <span className="text-xs font-semibold text-[#6B6458]">You</span>
        <div className="bg-white border border-[#D6CDBF] text-[#1B2A4A] px-4 py-3 rounded-2xl rounded-tr-sm shadow-sm">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D6CDBF] flex items-center justify-center mt-0.5">
        <svg className="w-4 h-4 text-[#6B6458]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </div>
    </div>
  );
}

function LoadingBubble() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B2A4A] flex items-center justify-center mt-0.5">
        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </div>
      <div className="flex flex-col gap-1 max-w-[80%]">
        <span className="text-xs font-semibold text-[#6B6458]">Examiner</span>
        <div className="bg-[#1B2A4A] text-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
          <p className="text-sm leading-relaxed font-examiner text-white/70 cursor-blink">
            Reviewing your answer
          </p>
        </div>
      </div>
    </div>
  );
}

export default function VivaSessionView({
  selectedCase,
  conversationHistory,
  currentRound,
  isLoading,
  hintUsedThisRound,
  error,
  onSubmitAnswer,
  onRequestHint,
  onGoHome,
}) {
  const [answer, setAnswer] = useState('');
  const [caseExpanded, setCaseExpanded] = useState(true);
  const chatEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationHistory, isLoading]);

  const handleSubmit = () => {
    if (!answer.trim() || isLoading) return;
    onSubmitAnswer(answer);
    setAnswer('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  // Display round — cap at 5 for display purposes
  const displayRound = Math.min(currentRound, 5);
  const roundSubject = ROUND_SUBJECTS[displayRound - 1] || 'Integration';

  return (
    <div className="min-h-screen bg-[#F5F0E8] flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-[#D6CDBF] sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Left: home button + case name */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onGoHome}
              id="go-home-btn"
              className="flex-shrink-0 flex items-center gap-1 text-sm text-[#6B6458] hover:text-[#1B2A4A] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Cases</span>
            </button>
            <div className="w-px h-4 bg-[#D6CDBF]" />
            <p className="text-sm font-semibold text-[#1B2A4A] truncate">{selectedCase?.name}</p>
          </div>

          {/* Center: round tracker */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {[1, 2, 3, 4, 5].map((r) => (
              <div
                key={r}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                  r < displayRound
                    ? 'bg-[#1B2A4A] text-white'
                    : r === displayRound
                    ? 'bg-[#1B2A4A] text-white ring-2 ring-[#1B2A4A] ring-offset-2'
                    : 'bg-[#D6CDBF] text-[#6B6458]'
                }`}
              >
                {r < displayRound ? '✓' : r}
              </div>
            ))}
          </div>

          {/* Right: subject badge */}
          <div className="flex-shrink-0">
            <span className="text-xs font-semibold bg-[#1B2A4A]/10 text-[#1B2A4A] px-3 py-1 rounded-full">
              {roundSubject}
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-4 flex flex-col gap-4">
        {/* Collapsible Case Panel */}
        <div className="bg-white border border-[#D6CDBF] rounded-2xl overflow-hidden shadow-sm">
          <button
            onClick={() => setCaseExpanded((v) => !v)}
            id="toggle-case-panel"
            className="w-full flex items-center justify-between px-5 py-3 text-left hover:bg-[#F5F0E8] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#1B2A4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm font-semibold text-[#1B2A4A]">Case Scenario</span>
            </div>
            <svg
              className={`w-4 h-4 text-[#6B6458] transition-transform duration-200 ${caseExpanded ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {caseExpanded && (
            <div className="px-5 pb-4 border-t border-[#D6CDBF]">
              <p className="text-sm text-[#1B2A4A] leading-relaxed pt-3 font-examiner">
                {selectedCase?.text}
              </p>
            </div>
          )}
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white border border-[#D6CDBF] rounded-2xl shadow-sm overflow-hidden flex flex-col" style={{ minHeight: '380px' }}>
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
            {conversationHistory.map((msg, i) => (
              <MessageBubble key={i} message={msg} isFirst={i === 0} />
            ))}
            {isLoading && <LoadingBubble />}
            <div ref={chatEndRef} />
          </div>

          {/* Error */}
          {error && (
            <div className="mx-5 mb-3 px-4 py-2 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              ⚠ {error}
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-[#D6CDBF] p-4 bg-[#F5F0E8]/50">
            {/* I'm Stuck button (only visible if hint not yet used this round) */}
            {!hintUsedThisRound && conversationHistory.length > 0 && !isLoading && (
              <div className="mb-3 flex items-center gap-2">
                <button
                  onClick={onRequestHint}
                  id="im-stuck-btn"
                  className="flex items-center gap-1.5 text-xs font-medium text-[#92400E] bg-[#FEF3C7] border border-amber-200 px-3 py-1.5 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.347.347a3.5 3.5 0 00-1.04 2.47H9.4a3.5 3.5 0 00-1.04-2.47L8.01 16.01z" />
                  </svg>
                  I'm Stuck — Get a Hint
                </button>
                <span className="text-xs text-[#6B6458]">One hint per round. Does not skip the question.</span>
              </div>
            )}

            <div className="flex gap-2 items-end">
              <textarea
                ref={textareaRef}
                id="answer-input"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                rows={3}
                placeholder={isLoading ? 'Examiner is reviewing your answer...' : 'Type your answer here... (Ctrl+Enter to submit)'}
                className="flex-1 text-sm border border-[#D6CDBF] rounded-xl px-4 py-2.5 bg-white text-[#1B2A4A] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1B2A4A]/20 resize-none disabled:opacity-50 disabled:cursor-not-allowed leading-relaxed"
              />
              <button
                onClick={handleSubmit}
                id="submit-answer-btn"
                disabled={!answer.trim() || isLoading}
                className="flex-shrink-0 px-4 py-2.5 bg-[#1B2A4A] text-white text-sm font-medium rounded-xl disabled:opacity-40 hover:bg-[#263a63] transition-colors cursor-pointer disabled:cursor-not-allowed h-[70px] flex flex-col items-center justify-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <span className="text-xs">Submit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
