import { useState } from 'react';

const SUBJECT_COLORS = {
  'Transfer Pricing': 'bg-purple-100 text-purple-800',
  'Financial Reporting': 'bg-blue-100 text-blue-800',
  'Audit': 'bg-red-100 text-red-800',
  'AFM': 'bg-green-100 text-green-800',
  'IBS': 'bg-yellow-100 text-yellow-800',
  'Ind AS 115': 'bg-blue-100 text-blue-800',
  'R&D Capitalisation': 'bg-indigo-100 text-indigo-800',
  'Deferred Tax': 'bg-purple-100 text-purple-800',
  'GST': 'bg-orange-100 text-orange-800',
  'Going Concern': 'bg-red-100 text-red-800',
  'Audit Independence': 'bg-pink-100 text-pink-800',
  'CSR': 'bg-teal-100 text-teal-800',
};

function CaseCard({ caseData, onStart }) {
  return (
    <div className="case-card bg-white border border-[#D6CDBF] rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-[#1B2A4A] leading-snug">{caseData.name}</h3>
        <p className="mt-1 text-sm text-[#6B6458] leading-relaxed">{caseData.tagline}</p>
      </div>

      {/* Subject Tags */}
      <div className="flex flex-wrap gap-1.5">
        {caseData.subjects.map((s) => (
          <span
            key={s}
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${SUBJECT_COLORS[s] || 'bg-gray-100 text-gray-700'}`}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Case text preview */}
      <p className="text-xs text-[#6B6458] leading-relaxed line-clamp-3 border-l-2 border-[#D6CDBF] pl-3 italic">
        {caseData.text}
      </p>

      <button
        onClick={() => onStart(caseData)}
        className="mt-auto w-full py-2.5 px-4 bg-[#1B2A4A] text-white text-sm font-medium rounded-lg hover:bg-[#263a63] transition-colors duration-200 cursor-pointer"
        id={`start-viva-${caseData.id}`}
      >
        Start Viva →
      </button>
    </div>
  );
}

export default function HomeView({ cases, apiKey, onSaveApiKey, onStartViva }) {
  const [localKey, setLocalKey] = useState(apiKey);
  const [customCaseText, setCustomCaseText] = useState('');
  const [customExpanded, setCustomExpanded] = useState(false);
  const [keyEditing, setKeyEditing] = useState(!apiKey);

  const handleStartCustomCase = () => {
    if (!customCaseText.trim()) return;
    onStartViva({
      id: 'custom',
      name: 'Custom Case',
      tagline: 'Your own case study',
      subjects: [],
      text: customCaseText.trim(),
    });
  };

  const handleSaveKey = () => {
    onSaveApiKey(localKey.trim());
    setKeyEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      {/* Header */}
      <header className="border-b border-[#D6CDBF] bg-white/70 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#1B2A4A] tracking-tight">CA Viva</h1>
            <p className="text-xs text-[#6B6458]">IBS Examiner — Paper 6</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#6B6458] hidden sm:inline">Gemini-powered · ICAI rubric</span>
            <span className="inline-flex items-center gap-1.5 bg-[#1B2A4A] text-white text-xs font-medium px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot inline-block"></span>
              CA Final 2024 Scheme
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#B45309] mb-3">
            Integrated Business Solutions
          </p>
          <h2 className="text-4xl font-bold text-[#1B2A4A] leading-tight mb-4">
            Practice CA Final Paper 6<br />
            <span className="text-[#263a63]">with an AI Examiner</span>
          </h2>
          <p className="text-base text-[#6B6458] max-w-xl mx-auto leading-relaxed">
            Socratic viva across 5 rounds. One case, five subject angles — Audit, FR, Direct Tax, Indirect Tax, AFM.
            Get ICAI-rubric feedback after every answer.
          </p>

          {/* Stats strip */}
          <div className="mt-8 inline-flex gap-8 bg-white border border-[#D6CDBF] rounded-2xl px-8 py-4 shadow-sm">
            {[
              { label: 'Pass Rate', value: '13%' },
              { label: 'Students/Year', value: '1.5L' },
              { label: 'Rounds per Case', value: '5' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-[#1B2A4A]">{value}</p>
                <p className="text-xs text-[#6B6458] mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* API Key Section */}
        <div className="mb-10 bg-white border border-[#D6CDBF] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#1B2A4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              <h3 className="text-sm font-semibold text-[#1B2A4A]">Gemini API Key</h3>
            </div>
            {!keyEditing && apiKey && (
              <button
                onClick={() => setKeyEditing(true)}
                className="text-xs text-[#B45309] hover:underline cursor-pointer"
              >
                Change
              </button>
            )}
          </div>
          {keyEditing ? (
            <div className="flex gap-2">
              <input
                id="api-key-input"
                type="password"
                value={localKey}
                onChange={(e) => setLocalKey(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveKey()}
                placeholder="AIza..."
                className="flex-1 text-sm border border-[#D6CDBF] rounded-lg px-3 py-2 bg-[#F5F0E8] text-[#1B2A4A] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1B2A4A]/20 font-mono"
              />
              <button
                onClick={handleSaveKey}
                disabled={!localKey.trim()}
                className="px-4 py-2 bg-[#1B2A4A] text-white text-sm rounded-lg disabled:opacity-50 hover:bg-[#263a63] transition-colors cursor-pointer"
              >
                Save
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg font-mono">
                ✓ API key saved — {apiKey.slice(0, 8)}••••••••
              </span>
            </div>
          )}
          <p className="mt-2 text-xs text-[#6B6458]">
            Key is stored locally in your browser only. Never sent to any server other than Google's Gemini API.
          </p>
        </div>

        {/* Case Cards */}
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-[#6B6458] uppercase tracking-widest mb-4">
            Pre-loaded Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cases.map((c) => (
              <CaseCard
                key={c.id}
                caseData={c}
                onStart={onStartViva}
              />
            ))}
          </div>
        </div>

        {/* Custom Case */}
        <div className="mt-8 bg-white border border-[#D6CDBF] rounded-2xl overflow-hidden shadow-sm">
          <button
            onClick={() => setCustomExpanded((v) => !v)}
            id="custom-case-toggle"
            className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#F5F0E8] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#1B2A4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="text-sm font-semibold text-[#1B2A4A]">Paste your own case</span>
            </div>
            <svg
              className={`w-4 h-4 text-[#6B6458] transition-transform duration-200 ${customExpanded ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {customExpanded && (
            <div className="px-6 pb-6 slide-down">
              <p className="text-xs text-[#6B6458] mb-3">
                Paste any IBS case scenario text. The AI examiner will construct 5 subject-angle questions from it.
              </p>
              <textarea
                id="custom-case-textarea"
                value={customCaseText}
                onChange={(e) => setCustomCaseText(e.target.value)}
                rows={6}
                placeholder="Paste your case scenario here..."
                className="w-full text-sm border border-[#D6CDBF] rounded-lg px-3 py-2 bg-[#F5F0E8] text-[#1B2A4A] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1B2A4A]/20 resize-y leading-relaxed"
              />
              <button
                onClick={handleStartCustomCase}
                disabled={!customCaseText.trim()}
                id="start-custom-viva"
                className="mt-3 px-5 py-2.5 bg-[#1B2A4A] text-white text-sm font-medium rounded-lg disabled:opacity-40 hover:bg-[#263a63] transition-colors cursor-pointer"
              >
                Start Viva with this case →
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D6CDBF] mt-16 py-6 text-center">
        <p className="text-xs text-[#6B6458]">
          CA Viva is an independent practice tool. Not affiliated with ICAI.
        </p>
      </footer>
    </div>
  );
}
