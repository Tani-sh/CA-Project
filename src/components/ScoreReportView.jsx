import { useEffect, useRef } from 'react';

const SUBJECT_BADGE_COLORS = {
  Audit: 'bg-red-100 text-red-800 border-red-200',
  'Financial Reporting': 'bg-blue-100 text-blue-800 border-blue-200',
  'Direct Tax': 'bg-purple-100 text-purple-800 border-purple-200',
  'Indirect Tax': 'bg-orange-100 text-orange-800 border-orange-200',
  'Financial Management': 'bg-green-100 text-green-800 border-green-200',
  Integration: 'bg-yellow-100 text-yellow-800 border-yellow-200',
};

function ScoreCircle({ score, outOf }) {
  const pct = Math.round((score / outOf) * 100);
  return (
    <div className="relative w-36 h-36">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E5E7EB" strokeWidth="2.5" />
        <circle
          cx="18" cy="18" r="15.9"
          fill="none"
          stroke="#1B2A4A"
          strokeWidth="2.5"
          strokeDasharray={`${pct} ${100 - pct}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-[#1B2A4A]">{score}</span>
        <span className="text-sm text-[#6B6458]">/ {outOf}</span>
      </div>
    </div>
  );
}

function RoundCard({ round, index }) {
  const pct = Math.round((round.score / round.outOf) * 100);
  const barColor = pct >= 70 ? '#166534' : pct >= 40 ? '#92400E' : '#991B1B';
  const badgeClass = SUBJECT_BADGE_COLORS[round.subject] || 'bg-gray-100 text-gray-700 border-gray-200';

  return (
    <div
      className="bg-white border border-[#D6CDBF] rounded-2xl p-5 fade-in shadow-sm"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#6B6458] w-6 h-6 rounded-full bg-[#F5F0E8] flex items-center justify-center border border-[#D6CDBF]">
            {round.round}
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeClass}`}>
            {round.subject}
          </span>
        </div>
        <span className="text-sm font-bold text-[#1B2A4A]">
          {round.score} <span className="text-[#6B6458] font-normal text-xs">/ {round.outOf}</span>
        </span>
      </div>

      {/* Score bar */}
      <div className="h-1.5 bg-[#F5F0E8] rounded-full overflow-hidden mb-4">
        <div
          className="h-full rounded-full score-bar transition-all"
          style={{ '--target-width': `${pct}%`, backgroundColor: barColor }}
        />
      </div>

      <div className="space-y-2.5">
        {/* What was strong */}
        <div className="flex gap-2.5">
          <div className="flex-shrink-0 mt-0.5">
            <span className="text-green-600 text-base">✓</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-green-700 mb-0.5">What you got right</p>
            <p className="text-xs text-[#1B2A4A] leading-relaxed">{round.strong}</p>
          </div>
        </div>

        {/* What was missed */}
        <div className="flex gap-2.5">
          <div className="flex-shrink-0 mt-0.5">
            <span className="text-red-500 text-base">✕</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-red-700 mb-0.5">What was missed</p>
            <p className="text-xs text-[#1B2A4A] leading-relaxed">{round.missed}</p>
          </div>
        </div>

        {/* ICAI Pointer */}
        <div className="flex gap-2.5 pt-1 border-t border-[#F5F0E8]">
          <div className="flex-shrink-0 mt-0.5">
            <span className="text-[#1B2A4A] text-base">📚</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#6B6458] mb-0.5">ICAI Reference</p>
            <p className="text-xs text-[#6B6458] leading-relaxed italic">{round.icaiPointer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ScoreReportView({ scoreReport, selectedCase, onTryAnotherCase, onRedoCase }) {
  if (!scoreReport) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
        <p className="text-[#6B6458] text-sm">Loading report...</p>
      </div>
    );
  }

  const { totalScore, outOf, rounds, overallFeedback } = scoreReport;
  const pct = Math.round((totalScore / outOf) * 100);
  const grade = pct >= 80 ? { label: 'Excellent', color: 'text-green-700' }
              : pct >= 60 ? { label: 'Good', color: 'text-[#1B2A4A]' }
              : pct >= 40 ? { label: 'Needs Work', color: 'text-[#92400E]' }
              : { label: 'Revise Thoroughly', color: 'text-red-700' };

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      {/* Header */}
      <header className="bg-white border-b border-[#D6CDBF] shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-[#1B2A4A]">Viva Complete</h1>
            <p className="text-xs text-[#6B6458]">{selectedCase?.name}</p>
          </div>
          <span className="text-xs font-medium text-[#6B6458] bg-[#F5F0E8] border border-[#D6CDBF] px-3 py-1 rounded-full">
            Score Report
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        {/* Score Hero */}
        <div className="bg-white border border-[#D6CDBF] rounded-2xl p-8 mb-8 shadow-sm text-center fade-in">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#6B6458] mb-6">
            Overall Performance
          </p>
          <div className="flex justify-center mb-5">
            <ScoreCircle score={totalScore} outOf={outOf} />
          </div>
          <h2 className={`text-3xl font-bold mb-1 ${grade.color}`}>{grade.label}</h2>
          <p className="text-sm text-[#6B6458]">
            {totalScore} out of {outOf} marks
          </p>

          {/* Overall feedback */}
          <div className="mt-6 text-left bg-[#F5F0E8] border border-[#D6CDBF] rounded-xl px-5 py-4">
            <p className="text-xs font-semibold text-[#1B2A4A] mb-1.5">Examiner's Overall Feedback</p>
            <p className="text-sm text-[#1B2A4A] leading-relaxed font-examiner">{overallFeedback}</p>
          </div>
        </div>

        {/* Round Breakdown */}
        <h3 className="text-sm font-semibold text-[#6B6458] uppercase tracking-widest mb-4">
          Round-by-Round Breakdown
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {rounds?.map((r, i) => (
            <RoundCard key={r.round} round={r} index={i} />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onRedoCase}
            id="redo-case-btn"
            className="flex-1 py-3 px-6 border-2 border-[#1B2A4A] text-[#1B2A4A] text-sm font-semibold rounded-xl hover:bg-[#1B2A4A] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            ↺ Redo This Case
          </button>
          <button
            onClick={onTryAnotherCase}
            id="new-case-btn"
            className="flex-1 py-3 px-6 bg-[#1B2A4A] text-white text-sm font-semibold rounded-xl hover:bg-[#263a63] transition-colors duration-200 cursor-pointer"
          >
            Try Another Case →
          </button>
        </div>
      </main>
    </div>
  );
}
