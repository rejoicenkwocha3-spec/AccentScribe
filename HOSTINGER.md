# Deploying AccentScribe on Hostinger (Node.js hosting)

AccentScribe is a standard Next.js 15 app (`next build` → `next start`). It needs a Hostinger plan that supports
**Node.js Web Apps** (Business / Cloud / VPS). Plain shared PHP hosting cannot run it.
> Not yet tested on a live Hostinger account — follow this checklist and report anything that differs.

## 1. One-time Supabase setup
1. Supabase Dashboard → **SQL Editor** → paste and run `supabase/migrations/0001_init.sql`.
   (Creates tables, row-level-security policies, the signup trigger and the private `audio` / `speech` storage buckets.)
2. **Authentication → URL Configuration**: set *Site URL* to `https://YOUR-DOMAIN` and add
   `https://YOUR-DOMAIN/auth/callback` to *Redirect URLs* (needed for email confirmation and password reset).
3. Copy the **service_role** key (Project Settings → API). Keep it secret — server only.

## 2. Create the Node.js app in hPanel
1. hPanel → **Websites → Add website → Node.js Apps → Import Git Repository**, choose `rejoicenkwocha3-spec/AccentScribe`
   (use the branch you want live).
2. Framework preset: **Next.js**. Node version: **22** (20+ works).
3. Build command: `npm install && npm run build`   Start command: `npm start`
   (`npm start` honours the `PORT` variable Hostinger provides.)
4. Add the environment variables below, then **Deploy**. Re-deploy after every env change.

## 3. Environment variables (hPanel → Node.js app → Environment variables)
| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | `https://your-domain.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | yes | `https://ybtpaxoxzifedhsnwuud.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Supabase anon (public) key |
| `SUPABASE_SERVICE_ROLE_KEY` | for payments | **Secret.** Used only by the Stripe webhook |
| `GEMINI_API_KEY` | for AI | **Secret.** Without it transcription/TTS return a clear "not configured" error |
| `GEMINI_MODEL` / `GEMINI_TTS_MODEL` | no | Defaults: `gemini-2.5-flash` / `gemini-2.5-flash-preview-tts` |
| `STRIPE_WEBHOOK_SECRET` | for payments | **Secret.** `whsec_…` from the Stripe webhook endpoint |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER/GROWTH/SCALE` | no | Default to the three test links supplied; replace with live links |

`NEXT_PUBLIC_*` values are baked in at **build** time — change them, then rebuild.

## 4. Stripe webhook (required — payments are never trusted from the redirect)
Stripe Dashboard → Developers → Webhooks → add endpoint `https://YOUR-DOMAIN/api/webhooks/stripe` with events
`checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`. Put its signing secret in `STRIPE_WEBHOOK_SECRET`.
Plans are mapped by amount ($47 / $57 / $97). In each Payment Link, keep prices exactly at those amounts.

## 5. Domain & SSL
Point the domain to the Node.js app in hPanel and enable the free SSL. Then open `/status` to confirm all three checks are green.

## Limits to know about
* Uploads go browser → Supabase Storage → server → Gemini (inline). Max 14 MB per file.
* Transcription of long files can take a minute or more; if Hostinger's reverse proxy times out requests early, raise the timeout or lower the file size.
