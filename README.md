# Chantier+

> Chantier+ est un projet de portfolio : une application de suivi de chantier pour une PME du bâtiment fictive.

Portfolio web app for a final-year engineering demo. The client, **Bâti Alpes** (Annecy, 14 people), is fictional. Nothing here is a real company result. The product replaces the spreadsheets, group chats and phone photos that small contractors use to run sites: delays show up on the dashboard, hours are clocked on the phone, snag items (réserves) keep their photo, and the client opens a read-only link instead of calling.

The interface is in French. The story is frozen on **Friday 21 November 2025 (ISO week 47)** so the sample delays, the planning bars and the “312 h” week stay coherent.

## Screenshots

Desktop dashboard, site file, and the worker’s phone home.

![Tableau de bord](docs/screenshots/dashboard.png)

![Fiche chantier](docs/screenshots/chantier.png)

![Aujourd’hui, mobile](docs/screenshots/mobile.png)

## Features

- Dashboard: sites in progress, late tasks, hours this week, open snags, planning bars, live activity.
- Site list and a week-by-week planning board (S45 → S2).
- Tasks and snag items, with a photo on each new réserve.
- Mobile clock-in / clock-out for compagnons (installable PWA shell).
- Read-only client link, for example `/suivi/suivi-tilleuls-demo`.
- Roles: conducteur de travaux, compagnon, client. Buttons and queries follow the role; Postgres RLS enforces it again when Supabase is on.
- CSV export of the site list.
- One-click demo logins, and a reset that reloads the week-47 story.

## Architecture

```mermaid
flowchart LR
  Browser[Browser / PWA] --> UI[Next.js App Router]
  UI --> Actions[Server actions + Zod]
  Actions --> Domain[Domain rules]
  Domain --> Demo[Demo file store]
  Domain --> DB[(Supabase Postgres)]
  DB --> RLS[Row Level Security]
  DB --> Storage[Storage bucket chantier-photos]
  Public[Share link /suivi/token] --> Actions
  Actions --> Secret[Server-only secret key lookup]
  Secret --> DB
```

`DEMO_MODE` is the default. The same repository interface talks to a JSON file under `.data/` or to Supabase. Domain rules (permissions, lateness, hours, planning columns, KPI totals) are plain TypeScript and do not import the framework.

## Data model

| Table | Role |
| --- | --- |
| `companies` | The fictional company. |
| `profiles` | 1:1 with `auth.users`. Role, name, company. Source of truth for authorization. |
| `chantiers` | Site: client, dates, phase bar, stored status, share token. |
| `memberships` | Who may see a site. Clients are linked here. |
| `tasks` | Work items and snag items (`kind = snag`). |
| `photos` | Caption plus a Storage path. Demo mode keeps a data URL in the JSON file instead. |
| `documents` | Plans, minutes, safety files. |
| `time_entries` | Clock-in rows. At most one open row per person. |
| `activities` | The dashboard feed. |

Progress on a site is **computed** from its tasks (`done / total`). The coloured status pill (Dans les temps, Vigilance, Retard, Réception, En attente permis) is **stored**: a conducteur’s judgement, not a raw count of late tasks. The seed is built so both tell the same story as the mock (12 sites, 5 late tasks out of 148 open, 312 h, 9 snags, 2 sites in réception).

IDs are UUID v4 (`gen_random_uuid()`), not `bigint identity`. They have to match `auth.users.id`. At this size the random index is irrelevant; the trade-off is noted rather than hidden.

## Row Level Security

Every public table has `ENABLE` and `FORCE ROW LEVEL SECURITY`. `anon` has no grants. Policies use `TO authenticated` plus a predicate. `auth.uid()` is wrapped in a scalar subquery so it is evaluated once per statement.

Helpers live in the **non-exposed** `private` schema, `SECURITY DEFINER`, `search_path = ''`, and they only read the caller’s profile. Role and company id are copied from `raw_app_meta_data` by `private.handle_new_user` when an Auth user is created. Policies never read `user_metadata` (that JSON is editable by the user). Signup is disabled in `supabase/config.jsonc`: accounts are seeded, not self-served.

| Role | Can |
| --- | --- |
| conducteur | Read and write the company’s sites, tasks, documents, hours. |
| compagnon | Read the company’s sites. Create tasks, snags and photos. Clock **their own** hours. |
| client | Read only sites where they have a `client` membership, including the site lead’s name. No writes, no hours, no activity feed. |

The public share link does **not** open the tables to `anon`. A server-only module, holding `SUPABASE_SECRET_KEY`, loads one row whose `share_token` equals the path. The token shape is checked first (`suivi-` plus 8–80 url-safe characters). The response is a small DTO: no emails, no hour rows.

In demo mode there is no Postgres, so the same permission checks run in the server actions. That mode is a recruiter sandbox, not a security boundary. Turn Supabase on before treating the app as multi-user.

## Run it

Requirements: Node.js 22. Docker is required only for the local Supabase stack.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Demo mode needs no database. The first mutation creates `.data/demo-db.json` (gitignored). Réglages → **Réinitialiser les données** reloads the seed.

### Demo accounts

Password for every seeded mailbox: `chantier-demo`.

| Person | Email | Role |
| --- | --- | --- |
| Camille Bernard | camille.bernard@chantierplus.demo | Conductrice de travaux |
| Yanis Khelifi | yanis.khelifi@chantierplus.demo | Compagnon |
| Claire Tilleul | claire.tilleul@chantierplus.demo | Cliente (Résidence Les Tilleuls only) |

The login screen also offers those three as one-click entries. Other seeded people use the same password.

Public client link, no login: http://localhost:3000/suivi/suivi-tilleuls-demo

### Local Supabase

```bash
npx supabase start
npx supabase db reset   # migrations + supabase/seed.sql
npx supabase status
```

Put the API URL, the publishable key and the secret key in `.env.local`, then set:

```bash
DEMO_MODE=false
APP_TODAY=2025-11-21
```

Keep `APP_TODAY` if you want the seeded week-47 story. Unset it and the app uses today’s date in Europe/Paris, which will mark November 2025 tasks as late.

Regenerate `supabase/seed.sql` after changing the TypeScript seed:

```bash
npm run generate:seed
```

## Tests

```bash
npm run lint
npm run typecheck
npm run test          # Vitest: KPIs, planning columns, permissions, hours, Zod, RLS file checks
npm run test:e2e      # Playwright: create a site, add a task and a snag with a photo, clock in, client link
npm run build
```

GitHub Actions runs lint, typecheck, unit tests and the production build. Playwright stays local because it downloads a browser; `npm run test:e2e` starts `next start` against demo mode.

The unit tests lock the mock numbers: 12 active sites, 3 starting in November 2025, 5 late tasks, 148 open tasks, 312 hours, 14 workers, 9 open snags, 2 réceptions, and the six planning bars (`2 / 9`, `3 / 7`, …).

## Deploy

Vercel for the app, Supabase free tier for Postgres, Auth and Storage.

1. Create a Supabase project and push the migration: `npx supabase link` then `npx supabase db push`.
2. Run `supabase/seed.sql` in the SQL editor (it inserts Auth users, and the migration’s trigger fills `profiles`).
3. In Authentication → URL configuration, allow the Vercel origin.
4. Set the Vercel env vars from `.env.example`. `DEMO_MODE=false`. Do not prefix the secret key with `NEXT_PUBLIC_`.
5. Deploy. `APP_TODAY=2025-11-21` keeps the demo week stable.

No secret belongs in git. `.env*` is ignored except `.env.example`.

## Decisions

- **Demo store beside Supabase.** A recruiter can click through the product with `npm run dev` and no Docker. The file store is single-process and not durable on serverless. Production uses Supabase.
- **Share links use the secret key on the server.** An `anon` policy that trusts a header or a query string would publish the table. The token is the capability; the lookup is one equality and returns a narrow DTO.
- **Roles live in `profiles`, copied from `app_metadata`.** JWTs go stale, and `user_metadata` is user-editable, so RLS does not read it.
- **`SECURITY DEFINER` helpers stay in `private`.** They exist so policies can read the caller’s role without recursive RLS. Each one filters on `auth.uid()`.
- **Signup is off.** This is an internal tool for 14 people. Creating a user is an Auth admin action with `app_metadata.role` and `company_id`, not a public form.
- **UUID primary keys.** Required to match `auth.users`. A `bigint identity` key would be denser and is the better default when there is no auth foreign key.
- **Status pill is not derived from late tasks.** “Vigilance” on Maison Perret can coexist with a late task. The late-task KPI is computed. Both are tested.
- **Clock timestamps use the demo day plus the real time of day** so a Friday-night story does not jump to 2026 during a demo, while clock-in / clock-out still produces a duration.
- **PWA.** `manifest.webmanifest`, an icon, and a tiny service worker registered in production. The worker does not cache API responses; the installable shell and the phone layout are the point.
- **Cache Components** stay on, as in the current Next.js starter. Session reads go through `io()` and a Suspense boundary so `Date.now()` is not baked into the static shell.
