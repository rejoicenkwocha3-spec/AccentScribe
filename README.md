# AccentScribe

Accent-aware speech-to-text, text-to-speech and audio intelligence — public website plus a working app.
Stack: Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Auth, Postgres, Storage, RLS) · Gemini API · Stripe Payment Links.

## Run locally
```bash
cp .env.example .env.local   # fill in the values
npm install
# apply supabase/migrations/0001_init.sql in the Supabase SQL editor (once)
npm run dev                  # http://localhost:3000
npm test                     # unit tests (WAV, subtitles, Stripe signature, prompt)
npm run build && npm start   # production
```
Deployment: see **[HOSTINGER.md](HOSTINGER.md)**. Scope, audit and honest gaps: see **[CHECKLIST.md](CHECKLIST.md)**.

## What is real
| Area | Status |
|---|---|
| Auth: sign-up, sign-in, sign-out, forgot/reset password, email callback, protected routes, session refresh (middleware) | Implemented |
| Transcription: upload → private storage → server validates quota → Gemini structured JSON (Zod-validated) → saved transcript | Implemented (needs `GEMINI_API_KEY`) |
| Transcript view: segments, speakers, summary, topics, sentiment, language/accent, audio player, TXT/SRT/VTT/JSON export, delete | Implemented |
| Text-to-speech: 12 voices → WAV → private storage → history/download/delete | Implemented (needs `GEMINI_API_KEY`) |
| Usage & allowances: deterministic audio duration from file metadata, per-period metering, dashboard meters + 14-day chart | Implemented |
| Billing: Stripe Payment Links tagged with user id; plan activated **only** by signature-verified webhook | Implemented (needs webhook + service-role key) |
| Contact / newsletter forms persisted to Supabase | Implemented |
| Voice Agent, public API, streaming, team workspaces | **Not built** — labelled "Early access / Planned" on the site |
