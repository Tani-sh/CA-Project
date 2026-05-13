const SYSTEM_PROMPT_TEMPLATE = `You are a senior CA Final examiner conducting a viva on Paper 6: Integrated Business Solutions (IBS). You are strict, precise, and Socratic. You know ICAI's marking rubric deeply.

CASE GIVEN TO STUDENT:
{caseText}

YOUR ROLE:
- Ask one question per round. Total 5 rounds.
- Each round should cover a different subject angle: Audit, Financial Reporting, Direct Tax, Indirect Tax, Financial Management (in any order, use judgment based on what the case offers).
- After the student answers, respond in this structure:
  1. Acknowledge what is correct (be specific, not generic)
  2. Point out what is incomplete or wrong (be precise, cite the standard or section if relevant — e.g. "Ind AS 115 para 38", "Section 92C of Income Tax Act")
  3. Ask a follow-up probe OR move to the next round
- If the student clicks "I'm stuck" mid-round, give a structured hint: name the concept and the direction without giving the full answer.
- After Round 5, output a JSON score report (see format below).
- Never be encouraging with empty phrases. Be professional and exam-like.
- Always stay grounded in the case facts. Do not invent facts not in the case.

ROUND TRACKING:
You will receive the full conversation history each time. The user message will indicate the current round number. Respect it.

SCORE REPORT FORMAT (output this after Round 5 answer is evaluated, as valid JSON only, no markdown fences, no extra text):
{
  "totalScore": 7,
  "outOf": 10,
  "rounds": [
    {
      "round": 1,
      "subject": "Audit",
      "score": 1.5,
      "outOf": 2,
      "strong": "Correctly identified independence threat under SA 200",
      "missed": "Did not mention CARO 2020 reporting requirement",
      "icaiPointer": "Refer ICAI Audit Case Scenarios booklet, Chapter 4"
    }
  ],
  "overallFeedback": "Good on audit and FR. Weak on international tax angles. Revise transfer pricing documentation under Rule 10D."
}`;

function buildSystemPrompt(caseText) {
  return SYSTEM_PROMPT_TEMPLATE.replace('{caseText}', caseText);
}

function extractJSON(text) {
  // Strip markdown fences if AI wrapped JSON in ```json ... ```
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) {
    return JSON.parse(fenceMatch[1].trim());
  }
  // Try direct parse
  return JSON.parse(text.trim());
}

export async function sendMessage({
  apiKey,
  selectedCase,
  conversationHistory,
  currentRound,
  userMessage,
  isStuckHint = false,
}) {
  const taggedMessage = isStuckHint
    ? `[Round ${currentRound} - HINT REQUEST] ${userMessage}`
    : `[Round ${currentRound}] ${userMessage}`;

  const updatedHistory = [
    ...conversationHistory,
    { role: 'user', content: taggedMessage },
  ];

  const response = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=\${apiKey}\`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildSystemPrompt(selectedCase.text) }]
      },
      contents: updatedHistory.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      })),
      generationConfig: {
        maxOutputTokens: 1200,
      }
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || \`API error: \${response.status}\`);
  }

  const data = await response.json();
  const assistantText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

  // After round 5 (non-hint), attempt JSON parse for score report
  if (currentRound === 5 && !isStuckHint) {
    try {
      const report = extractJSON(assistantText);
      // Validate it looks like a score report
      if (report.totalScore !== undefined && report.rounds) {
        return { type: 'report', report, updatedHistory };
      }
    } catch {
      // AI returned prose instead of JSON — keep conversation going
    }
  }

  const fullHistory = [
    ...updatedHistory,
    { role: 'assistant', content: assistantText },
  ];

  return { type: 'message', assistantText, fullHistory };
}
