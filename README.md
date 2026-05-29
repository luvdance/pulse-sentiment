# PULSE — Citizen Sentiment Platform

An **independent, unofficial** civic-sentiment platform for the 2027 Nigerian
election cycle. It measures *opinion* — direction of the country, issue
priorities, and party sentiment — and is deliberately **not** a vote, a forecast,
or an official result. It is **not affiliated with INEC**.

> The "opinion poll" framing is a legal design choice, not branding. Keep it.

## How it works

- **Frontend** (React + Vite) collects one anonymous response and shows the
  aggregate dashboard.
- **Backend** (Express) stores each response as a row and serves the aggregate.
- The **counter and every chart are derived from stored responses** — the count
  can never drift from what's actually recorded.
- Responses are validated server-side; only well-formed ones are stored.

Each submission stores **opinion only**: direction, up to three issues, party
sentiment, and an optional zone. No names, phone, email, location, or PVC/BVAS
data — by design.

## Stack

- React 18 + Vite (client)
- Express (API)
- Append-only NDJSON file store (zero native deps; swap for a real DB in prod)
- recharts (dashboard)

## Project structure

```
server/
  index.js       Express app + routes (/api/aggregate, /api/respond, /api/health)
  db.js          storage (NDJSON file) — swap for Postgres/SQLite in production
  aggregate.js   pure: stored rows -> dashboard aggregate (derives the counter)
  sanitize.js    server-side validation (keeps the counter honest)
  seed.js        optional demo data: npm run seed [count]
src/
  main.jsx       app entry
  App.jsx        state machine + layout, submit handling
  theme.js       colour tokens
  constants.js   survey definitions (issues, parties, zones) — shared with server
  index.css      global styles + fonts
  lib/api.js     fetch wrapper to the API (+ offline fallback)
  styles/shared.js  reusable style fragments
  components/    Ribbon, Header, Footer, ui/{Loading,Stat,Block,Choice,Progress,Panel}
  screens/       Intro, Consent, Survey, Done, Dashboard
```

`src/constants.js` is the single source of truth for issues/parties/zones and is
imported by both the client and the server's validation.

## Run locally

```bash
npm install
npm run dev          # runs the API (:8787) AND the web app (:5173) together
```

Open http://localhost:5173. The web app proxies `/api` to the backend in dev.

Other commands:

```bash
npm run seed 600     # insert 600 synthetic responses so charts aren't empty
npm run api          # backend only
npm run web          # frontend only
npm run build        # production build of the frontend
```

A starting demo is recommended once: run `npm run dev` in one place, then
`npm run seed` once so the dashboard has data. Real submissions add to it.

## Push to a new git repo

```bash
git init
git add .
git commit -m "Initial commit: PULSE citizen-sentiment platform"
git branch -M main
git remote add origin https://github.com/<you>/pulse-sentiment.git
git push -u origin main
```

The data directory (`server/data/`) is gitignored, so stored responses never
land in version control.

## Deploying

- Set `VITE_API_BASE_URL` to your deployed API origin when building the
  frontend (otherwise it calls `/api` on the same origin).
- Replace `server/db.js` with a managed database. Keep the three exports
  (`insertResponse`, `allResponses`, `count`) and the rest of the server is
  unchanged. (The file store rewrites/reads the whole file and is fine for a
  prototype, not for scale.)

## Before any real launch (not optional)

1. **NDPA registration.** Processing >200 data subjects makes you a "controller
   of major importance" — register with the Nigeria Data Protection Commission
   (NDPC), appoint a Data Protection Officer, publish a privacy policy.
2. **Consent & deletion that actually work.** Wire the consent gate to the
   backend and provide a working withdrawal / deletion path.
3. **Anti-manipulation.** Open online polls are trivially stuffed — add rate
   limiting, deduplication, and abuse detection. State limitations openly.
4. **Keep collecting opinion only.** Never ingest the voter register, PVC, or
   BVAS data, and never present output as an official or projected result.
5. **Get a lawyer's review** before launch.

---

*This is a civic-feedback tool. Independent of, and not affiliated with, INEC or
any political party.*
