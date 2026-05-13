# CA Viva — IBS Examiner

**Practice CA Final Paper 6 (Integrated Business Solutions) with an AI examiner.**

[![Built with Gemini](https://img.shields.io/badge/AI-Gemini%201.5%20Flash-blue)](https://aistudio.google.com/)
[![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8)](https://tailwindcss.com)

---

## What Is This?

CA Viva is an AI-powered exam practice tool for CA Final students. It simulates a Socratic viva conducted by a strict AI examiner on Paper 6: Integrated Business Solutions (IBS).

**The problem:** CA Final Paper 6 IBS is brand new (2024 scheme), multidisciplinary, and has zero dedicated practice tools. Students must navigate Audit, Financial Reporting, Direct Tax, Indirect Tax, and AFM — all within a single case study.

**The user:** CA Final students. ~1.5 lakh appear each year. 13% pass rate.

**The solution:** An AI examiner that conducts a Socratic viva — 5 rounds, one question per subject angle — and gives ICAI-rubric feedback on every answer.

---

## How It Works

1. **Select a case** — 3 pre-loaded case studies, or paste your own
2. **The AI examiner asks questions** — one per round, covering Audit, FR, DT, IDT, and AFM
3. **You answer** — in the chat interface
4. **Get feedback** — the examiner acknowledges what's right, points out what's missing (with standards cited), and probes deeper
5. **Get a score report** — after Round 5, a structured report shows your score per round, strengths, misses, and ICAI reference pointers

---

## Pre-loaded Cases

| # | Case | Key Issues |
|---|------|-----------|
| 1 | Ramesh Steels Ltd. | Transfer pricing, going concern, related party SEBI compliance |
| 2 | Nirmala Pharma Pvt. Ltd. | Ind AS 115 revenue recognition, R&D capitalisation, deferred tax |
| 3 | GreenBuild Infrastructure Ltd. | Construction contracts, covenant breach, auditor independence, CSR |

---

## Setup

### Prerequisites
- Node.js 18+
- An [Gemini API key](https://aistudio.google.com/) (Gemini 1.5 Flash)

### Run locally

```bash
git clone <repo>
cd ca-viva
npm install
npm run dev
```

Open `http://localhost:5173`, enter your Gemini API key in the app, and start your viva.

> **Note:** Your API key is stored only in your browser's `localStorage`. It is never sent to any server other than Google's Gemini API.

---

## Distribution Strategy

- **caclubindia.com** — India's largest CA community
- **r/CharteredAccountants** — Reddit community
- **CA Telegram groups** — Coaching institute channels
- **WhatsApp** — Coaching institute student groups

---

## What's Next

- Student performance analytics across sessions
- Peer leaderboard
- Teacher dashboard for coaching institutes
- More case studies across all CA Final papers

---

## Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS v4
- **AI:** Gemini API (Gemini 1.5 Flash)
- **Fonts:** Inter (sans-serif) + Lora (serif for examiner tone)
- **No backend required** — API key is managed client-side
