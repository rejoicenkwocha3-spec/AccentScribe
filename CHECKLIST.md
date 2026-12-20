# Implementation checklist & reference audit

## Reference audit (deepgram.com)
Inspected: homepage (full HTML + CSS tokens), `/pricing`, `/platform`, `/product/{speech-to-text,text-to-speech,voice-agents}`,
the full nav/footer link inventory (~40 routes), plus the user's iPad screenshots of the homepage.
**Not inspected:** authenticated console/dashboard (login-gated, not bypassed), `/product/audio-intelligence`, `/product/saga`,
`/benchmarks`, individual customer/blog/solution pages in depth. Pixel-level comparison was done against the supplied screenshots only.

## Design tokens taken from the reference CSS
Palette (quartz #e042ff, bakelite #fa8100, limestone #fcfaf8, vinyl #1d1d1d, led #7f39ff, glass #00b2ff, phosphor #7cd941, clay #eb2a2e, brass #f7f300),
1440px container, mono uppercase pill buttons, grain/halftone textures, condensed display headings, mega-menu header, mono eyebrow labels.

## Deliberate deviations
* **Fonts:** the reference uses proprietary Perfektta. Substituted with Instrument Sans (condensed axis) + Work Sans + Azeret Mono (open fonts); wordmark in Fraunces.
* **No mockups / invented proof (per brief):** the reference's fake-able elements — customer logos, testimonials, "190K+ years of audio" stats, live demo widgets, product screenshots —
  are replaced with truthful equivalents (supported formats, product principles, facts derived from the code's own limits).
* **Imagery:** reference photography/3D renders are not reproducible; replaced with original CSS/SVG tiles, waveforms and textures.
* **CTAs:** "Get started" and "Sign in" everywhere (per brief).
* **Pages with no real content yet** (customers, events, webinars, careers) say so plainly instead of inventing content.

## Pages (all return 200)
Home · Platform · Pricing · Languages · Product ×4 (STT, TTS, Voice Agent, Audio intelligence) · Solutions ×8 · Blog + 4 posts · Resources · Customers · Partners ·
Marketplace · Events · Webinars · Startup program · About · Careers · Contact · Docs · Changelog · Status · Terms · Privacy · Login · Signup · Forgot/Reset password ·
Dashboard: Overview, Transcribe, Transcripts (+detail), Text-to-speech, Billing, Settings.

## Assumptions you should confirm
1. Plan names: **Starter $47 / Growth $57 / Scale $97** (mapped to your three links in order).
2. Billing period shown as **/ month** (`PLAN_PERIOD` in `lib/plans.ts`). Change if the Stripe links are one-time or annual.
3. Allowances (300/1,000/3,000 min; 100k/400k/1.5M TTS chars; Free 10 min + 3k chars) are my defaults — edit `lib/plans.ts`.
4. AI provider is Gemini (the only AI credential type mentioned). Audio is sent to Google for processing; stated in the Privacy page.
5. Terms/Privacy are starter templates — have them lawyer-reviewed. Medical/pharma/government pages explicitly state no HIPAA/GxP/FedRAMP certification.

## Testing status
| Check | Result |
|---|---|
| `tsc --noEmit`, `next build` | pass |
| Unit tests (WAV header, SRT/VTT/TXT, Stripe signature incl. tamper/replay, prompt) | 5/5 pass |
| All 36 public routes | 200 |
| Protected routes/APIs when signed out (redirect / 401), webhook bad-signature 400, form validation 400 | pass |
| Visual check desktop 1440 / tablet 1000 / mobile 390, no horizontal overflow | pass (home, product, pricing, auth) |
| Supabase reachable | yes |
| **Database migration applied** | **NO — `transcripts` table not found; run `supabase/migrations/0001_init.sql`** |
| Signed-in flows (upload, transcribe, TTS, billing activation, RLS) | **Not tested end-to-end** — blocked on migration, `GEMINI_API_KEY`, service-role key and Stripe webhook secret |
