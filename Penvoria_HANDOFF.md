# Penvoria — complete technical handoff for Claude

**Source of truth:** `Deftcryo11/penvoria`, branch `main`, commit `8f80adff1b16792c92bb86c72b53776f84146240` (the production release verified on 2026-12-02).  
**Document date:** 2026-12-02.  
**File:** `Penvoria_HANDOFF.md`.  
**Important:** This handoff includes complete source text for all text files in the Git tree at the referenced commit, except the single intentional API-key redaction in `config.js`. No runtime keys, bearer tokens, private credentials, user financial records, or binary image bytes are embedded. Binary files are enumerated and linked to their exact version. The appendix is a *reference snapshot*, not a build instruction; clone the repo for editable files.

## 1. Website identity, stack, hosting

- **App:** Penvoria (previously Velmora), a personal monthly finance and budgeting application in **Maldivian Rufiyaa (MVR)**.
- **Audience:** Personal authenticated account owners planning income, needs, expense allocations, savings and bills; responsive desktop and installable iPhone web app.
- **Production:** https://penvoria.vercel.app/
- **GitHub:** https://github.com/Deftcryo11/penvoria
- **Latest verified production deployment:** `dpl_FZMqxbiBBjVvVU1wUPNGvVaG1Kpr`, READY, commit `8f80adff...`. This is the 2026-11-10 deployment checked again for this handoff. No later production deployment appeared in the inspected records; verify afresh before pushing.
- **Branches:** `main` production, `beta-testing` for development/preview. The prior beta and main histories diverged; PR #5 was merged from the release reconciliation branch `release-penvoria-stage1-2026-11-10`, not by force-pushing `beta-testing`. Verify/rebase `beta-testing` against current `main` before new work. Original unmergeable PR #4 was closed; release PR: https://github.com/Deftcryo11/penvoria/pull/5
- **Hosting:** Vercel static deployment connected to GitHub; pushing a preview branch produces Preview deployment, pushing/merging to `main` produces production. No Next.js/Vite/React/Vue/Tailwind, server framework, CMS, `package.json`, `package-lock.json`, or build pipeline in the Git tree. The site is plain HTML + CSS + browser JavaScript.
- **Local run:** Node >=22 is used in GitHub Actions for tests; the README recommends `python -m http.server 5500` and opening http://localhost:5500/ (never open `file://` due to service-worker/auth constraints). No `npm install` required; no `npm run build` exists. CI test command: `node --test tests/*.test.cjs`. Syntax check: run `node --check` for root `*.js` and `tests/*.cjs`.
- **Supabase:** cloud-hosted Auth, Postgres and Row Level Security. Existing project name `penvoria`, region `ap-northeast-2`; URL prefix `https://thzscsrwvnmlclvnivvf.supabase.co`. Uses `@supabase/supabase-js@2` **major version** via jsDelivr CDN (not version-pinned to an exact minor). Frontend uses `window.supabase.createClient(...)`.
- **Other CDN dependencies:** `jspdf@4.2.1` and `jspdf-autotable@5.0.9` from jsDelivr for PDF report export. Native browser APIs for service worker/PWA, Web Locks, localStorage and Web Share where available.
- **Authentication:** Supabase email/password with password reset at `reset-password.html`. Auth redirect URLs must be configured for production, preview and localhost when needed.
- **Routing:** `index.html` as a single-page application with in-memory `view` state and `render()` wrappers. Dedicated `reset-password.html` and `offline.html` are separate pages. Do not convert routing frameworks casually.
- **Environment variables:** None are read from `process.env` or a checked-in `.env` in this vanilla frontend. `config.js` currently provides `window.PENVORIA_CONFIG = { url, publishableKey }` for Supabase. If refactoring to environment injection, use **`SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`** as *suggested new build-time names*, not existing requirements; expose only the publishable key to the browser. **Never expose `SUPABASE_SERVICE_ROLE_KEY`, DB passwords, auth tokens, or other secrets.** The actual publishable key is intentionally redacted from this handoff and must be obtained from the owner's Supabase dashboard or securely configured environment.
- **Production PWA:** `manifest.webmanifest`, `sw.js`, `pwa.js`; app shell assets cached, but not Supabase responses or financial data. Opening/reloading while offline is not supported; offline navigation returns `offline.html`. Save drafts locally only for interrupted writes.

## 2. Directory structure and complete current code

**Exact Git tree at commit `8f80adff`:**

```text
.github/
  workflows/
    beta-reliability.yml
    verify.yml
.gitignore
README.md
STAGE1-QA.md
app.js
apple-touch-icon.png [binary; 3917 bytes]
bills-calendar-ui.js
bills-calendar.css
bills-calendar.js
budget-month-picker.css
budget-month-picker.js
cloud-refresh.js
cloud.js
config.js
conflict-recovery.js
entry-date-picker.css
entry-date-picker.js
export.js
favicon.svg
features.css
features.js
history-month-delete.js
icon-192.png [binary; 5322 bytes]
icon-512.png [binary; 15675 bytes]
index.html
manifest.webmanifest
mobile-more-nav.js
modal-scroll-lock.js
month-delete-safety.js
offline.html
photo_6262299451762349816_w.jpg [binary; 382443 bytes]
photo_6262299451762349817_w.jpg [binary; 266942 bytes]
pwa.js
recurring-groups.js
recurring.css
recurring.js
report-range.js
reset-password.html
savings-goals-model.js
savings-goals.css
savings-goals.js
spending-insights-model.js
spending-insights-ui.js
spending-insights.css
style.css
sw.js
tests/
  bills-calendar.test.cjs
  cloud-write-safety.test.cjs
  finance.test.cjs
  mobile-navigation.test.cjs
  month-delete-safety.test.cjs
  recurring-groups.test.cjs
  safety.test.cjs
  savings-goals-linked.test.cjs
  savings-goals.test.cjs
  spending-insights.test.cjs
  upcoming-bills.test.cjs
theme.js
upcoming-bills.js
```

**Binary assets** (cannot be meaningfully rendered as Markdown source; retrieve unchanged from the exact Git commit):

| Asset | Bytes | Exact file |
|---|---:|---|
| `apple-touch-icon.png` | 3917 | [GitHub file](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/apple-touch-icon.png) |
| `icon-192.png` | 5322 | [GitHub file](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/icon-192.png) |
| `icon-512.png` | 15675 | [GitHub file](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/icon-512.png) |
| `photo_6262299451762349816_w.jpg` | 382443 | [GitHub file](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/photo_6262299451762349816_w.jpg) |
| `photo_6262299451762349817_w.jpg` | 266942 | [GitHub file](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/photo_6262299451762349817_w.jpg) |

There is **no package.json** (or lockfile) and **no SQL migrations directory** in the repository. The live database schema is captured below from read-only Supabase metadata inspection. All text source, including HTML/CSS/JS, workflow configuration, test suites and README, is reproduced verbatim in the final Appendix A, except the API-key redaction in `config.js`.

### Database schema and database-level behavior

The following schema is a **structurally equivalent reconstruction from live Postgres metadata**, **not** original migration SQL. It is for understanding, not for applying to an already-initialized production database:

```sql
create table public.monthly_budgets (
  user_id uuid not null references auth.users(id) on delete cascade,
  month date not null,
  data jsonb not null default '{"needs":[],"income":[],"savings":[],"expenses":[]}'::jsonb,
  updated_at timestamptz not null default now(),
  revision uuid not null default gen_random_uuid(),
  constraint monthly_budgets_pkey primary key (user_id, month),
  constraint data_must_be_object check (jsonb_typeof(data) = 'object'),
  constraint month_must_start_on_first check (extract(day from month) = 1)
);

create table public.recurring_templates (
  id uuid not null default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_type text not null
    check (entry_type = any (array['income','needs','savings','expenses'])),
  title text not null
    check (char_length(btrim(title)) between 1 and 80),
  category text not null default 'Other / Custom',
  custom_category text,
  amount numeric not null check (amount > 0 and amount <= 999999999999.99),
  day_of_month integer not null check (day_of_month between 1 and 31),
  start_month date not null check (extract(day from start_month) = 1),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index recurring_templates_user_idx
  on public.recurring_templates(user_id, created_at);
```

Actual revision-bump function, retrieved from the live DB:

```sql
CREATE OR REPLACE FUNCTION public.penvoria_bump_revision()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
    NEW.revision := gen_random_uuid();
    NEW.updated_at := clock_timestamp();
    RETURN NEW;
END;
$function$;

CREATE TRIGGER penvoria_bump_revision_trigger
BEFORE UPDATE ON public.monthly_budgets
FOR EACH ROW EXECUTE FUNCTION penvoria_bump_revision();
```

RLS enabled on **both** tables. Each table has SELECT, INSERT, UPDATE and DELETE policies scoped to the owner, on role `authenticated`, using `(select auth.uid()) = user_id`. INSERT has `WITH CHECK`; UPDATE has both `USING` and `WITH CHECK`; SELECT and DELETE have `USING`. Actual policy names:

```text
monthly_budgets:
  Read own monthly budgets         SELECT  USING owner
  Create own monthly budgets       INSERT  WITH CHECK owner
  Update own monthly budgets       UPDATE  USING owner WITH CHECK owner
  Delete own monthly budgets       DELETE  USING owner

recurring_templates:
  recurring_templates_select_owner  SELECT  USING owner
  recurring_templates_insert_owner  INSERT  WITH CHECK owner
  recurring_templates_update_owner  UPDATE  USING owner WITH CHECK owner
  recurring_templates_delete_owner  DELETE  USING owner
```

Use only additive/reviewed migrations on a non-production environment if schema changes become necessary; do **not** run reconstructed DDL against production. The `goals` array is in `monthly_budgets.data` JSON, not a separate table; linked savings transactions store `goalId` in monthly savings entries. Recurring billing templates are in `recurring_templates`.

## 3. Design system and UI conventions

**Light theme** from actual `style.css` root variables:

```css
:root {
  color-scheme: light;
  --bg: #f5f8f9;
  --panel: #ffffff;
  --text: #1a303d;
  --muted: #82919c;
  --border: #e7edef;
  --accent: #11796f;
  --accent2: #e4f5f1;
  --sidebar: #ffffff;
  --danger: #d46262;
  --shadow: 0 8px 28px rgba(23,46,60,.035);
  --radius: 14px;
  --card-gap: 20px;
}
```

**Dark theme** is enabled on `html.dark, body.dark`:

```css
--bg: #101c25;
--panel: #192b36;
--text: #ebf5f6;
--muted: #9aaeba;
--border: #2d4350;
--accent: #60d0bf;
--accent2: #204641;
--sidebar: #162630;
--shadow: none;
```

Typography: `14px/1.5 Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` in `body`; no bundled font file. Sidebar logo 22px 800 weight; heading 29px; card/panel radius usually 14px, compact controls ~9-12px rounding. Desktop sidebar width 249px (215px at <=1050px), sticky; topbar height 73px; content max-width 1500px; dashboard summary four columns. Card backgrounds use `var(--panel)`, subtle borders and shadows. Main breakpoints visible at <=1100, <=1050, <=900, <=700 and <=600px, with some component-specific smaller breakpoints. <=700px uses phone layout and bottom navigation.

Mobile bottom bar: **five primary tabs** `Overview`, `Planning`, `Spending`, `Goals`, `More`; More opens `Spending Insights`, `Monthly History`, `Recurring Transactions`. Desktop sidebar keeps direct page buttons. Standalone PWA uses a stable viewport height (`100svh`) with content scrolling within `.main` and bottom bar outside the scroller to avoid slight movement when scrolling. Maintain `env(safe-area-inset-bottom)` and the keyboard/modal scroll lock; avoid reverting to a `position: fixed` bar inside scrolling content.

Theme is **system/light/dark** selected using `theme.js` and `localStorage["penvoria-appearance"]`. It follows OS preference by default, syncs across tabs and updates the browser theme color meta.

CSS is split by feature: `style.css` global, `features.css`, `recurring.css`, `bills-calendar.css`, `savings-goals.css`, `spending-insights.css`, custom month/date picker CSS. Prefer reuse of `panel`, `stat`, `primary`, `secondary`, `pg-*`, `pr-*`, `si-*` patterns and theme variables. Existing buttons, dialogs, nav, form validation and focus states should be preserved.

## 4. Accomplished versus unfinished

### Completed and user-verified (as last reported in the project conversation)
- Account sign-in, monthly budget overview, Planning and Spending, saved entries, monthly history and reporting infrastructure.
- Bills calendar, upcoming bill views, partial/paid payment tracking driven exclusively by linked expenses (not auto-generated payments); grouped recurring templates.
- Savings goals with target, deadline, current progress based on **actual transferred** savings, linked saved entries shown with date/amount/month, archive, recoverable delete and restore. Linked historical transactions remain unchanged on deletion; deleted goal definitions are retained for restoration.
- Desktop sidebar, iPhone five-tab navigation plus More menu, dark/light/system theme, installable iPhone PWA and update flow.
- Latest iPhone nav scroll stability and Goals/More access were explicitly tested by the user and reported working.
- Supabase revision-based saves, local pending recovery drafts, one-editor Web Locks (same browser), manual and on-focus cloud refresh, conflict comparison UI, owner-scoped RLS policies.
- GitHub PR #5 merged into main, Vercel production READY at commit `8f80adff`.

### Implemented but **not** established by a live end-to-end audit
- All GitHub Actions regression tests passing on the exact current commit (the repository contains tests/workflows, but the last conversation did not establish a complete passing CI result).
- Cross-device simultaneous-edit race simulations with real Supabase and multiple authenticated clients.
- iPhone PWA across all Safari/iOS versions and dynamic keyboard scenarios.
- Full Supabase Auth password-reset email delivery and redirect flow for every environment.
- Report export contents, especially edge cases with no data.
- Site performance and accessibility measurements.
- Supabase auth security advisor previously flagged **leaked-password protection disabled**; check dashboard and enable if appropriate. Security policies were inspected and owner-scoped.

### Known cautions / unresolved design tradeoffs
- **Month deletion** intentionally fails closed when the selected month contains savings goal definitions (even archived/deleted ones). This protects linked history; a future migration/preservation workflow is needed if the owner later wants to delete these months.
- **Archived goal deletion** is a **soft/recoverable delete**, not permanent physical removal; do not silently change this into a destructive SQL delete.
- **Offline app launch is not supported**; offline navigations show an offline page. Draft storage is locally readable until synced; do not clear PWA storage with unsynced changes.
- Preview and production may share the same Supabase data. Use disposable test records, never real personal-finance data for destructive testing.
- README still contains some pre-release descriptions such as "v1.7 beta" and older goal-deletion behavior; read latest code and this handoff instead of assuming README wording is current.
- Access to billing/recurring/cross-device data depends on authenticated user; build READY does not prove functional correctness.
- No database migration files checked in. Snapshot/recreate migration history only after reviewing the existing live schema and policies.
- No server-side security boundary in browser logic; RLS and scoped Auth are the actual DB access controls.

## 5. Architectural decisions and rejected approaches

- **Vanilla SPA** instead of Next/React/Vue: lightweight, low-build deployment, easy browser-based PWA. Preserve script-order-dependent globals (`state`, `month`, `view`, `render`) and wrappers in later feature scripts before refactoring; modules intentionally monkey-patch `render()` to add feature-specific content.
- **Supabase per-user cloud records** replaced earlier browser-only storage; user data must be scoped by `user_id`. `config.js` contains only public publishable configuration; no server secrets.
- **Revision/optimistic locking** for `monthly_budgets`: UPDATE conditions include `user_id`, `month` and prior `revision`, and trigger bumps revision. Conflicts must not silently overwrite data. Recovery requires manual review and optional backup.
- **One edit tab per account per browser** using Web Locks prevents same-browser tab races. It does not replace revision checks for other devices.
- **No automatic recurring expense creation.** Templates and bills are informational until the user explicitly records/links an actual transaction. Paid/partial states come from those linked expenses.
- **Savings goals stored in monthly JSON** to avoid new tables. This simplifies deployed schema but makes goal definitions depend on the creation month's existence; deletion guard preserves correctness.
- **Soft deletion of archived goals** instead of deleting goal definitions and orphaning historical savings. Preserve links and allow restoration.
- **Standalone fixed visual layout + separately scrolling content** was adopted after iPhone PWA bottom nav shifted upward during scrolling. Do not revert the standalone `100svh` flex + inner-scroller design without testing on an installed iPhone PWA.
- **Five-tab mobile nav with More** chosen over squeezing seven small tabs; preserves usability while giving direct access to Goals.
- **Service worker explicitly avoids financial/Supabase caching** to reduce leaked/sensitive stale records and keep server as source of truth; bump `CACHE_NAME` when modifying cached assets and never force update while unsynced.
- **Beta-first deploy:** push to `beta-testing`, test Preview in desktop and iPhone, then merge cleanly to main. Last beta branch had diverged history from main; PR #4 was not mergeable, so release changes were copied onto a main-based branch and merged via PR #5. Reconcile future branch history, do not force update `main`.

## 6. Immediate next steps (prioritized)

1. Clone the exact **main** commit, list all scripts/pages, and run `node --test tests/*.test.cjs` plus `node --check`. Confirm CI status. **Do not assume the checks passed from Vercel's READY build alone.**
2. Reconcile or recreate `beta-testing` from up-to-date `main` without losing unmerged work; verify HEAD and merge base. Never force-push production.
3. Run signed-in smoke tests using disposable records: month save/refresh, expenses, recurring bill partial/full payments, linked goal entries, archive/delete/restore, history deletion guard, conflict UI.
4. Run iPhone PWA regression checks: five primary tabs, More menu, keyboard/modal, safe-area, scroll-stable bottom nav, saved/unsaved update prompts.
5. Verify password-reset redirects, Supabase RLS with two test accounts, latest auth security-advisor warnings and leaked-password protection configuration; do not reveal service keys.
6. Update outdated README statements to match this released implementation; document how to set up `config.js` safely in a new environment.
7. Add automated browser integration tests for the above workflows and real (isolated) Supabase tests for revision conflict scenarios.
8. Consider hardening money/category analytics (unallocated custom categories, matching Needs budgets, round-to-cents behavior) after reliability work.
9. Only then design future Penvoria functionality (e.g., improved reports and optional dashboards) without altering existing personal financial data.

## 7. Instructions for Claude

**Repository instructions:** Work in `Deftcryo11/penvoria`. Use latest `main` as reference, not this handoff's branch. Never assume an old local folder is current. Create or cleanly reconcile `beta-testing` before changing code. Provide Preview Vercel URL and commit hash after each testing iteration. Never merge to `main` until the owner explicitly approves.

**Coding:** Use existing vanilla HTML/CSS/JS and the current global function structure. No frameworks or build tools unless the owner approves a migration plan. Prefer clear named functions, short feature-scoped modules and shared theme variables. Preserve existing `window.Penvoria*` helpers, script-order dependencies, `render()` wrapper conventions, PWA cache list/version, and mobile behavior. Match desktop and mobile UX. Escape untrusted text when injecting HTML. Do not expose credentials.

**Data safety:** The highest priority. Never lose/update another user's records. Preserve revision comparisons, conflict drafts and manual resolution, owner RLS policies, stable IDs, recurring-template links, `goalId` links, archived/soft-deleted goal records, and historic months. Do not auto-create expenses or count planned-but-untransferred savings as goal progress. Do not perform destructive live DB changes without explicit approval, backup, migration and tests.

**Validation:** After each change, run Node test suite, JS syntax checks, device/viewport tests and signed-in isolated scenarios. Test `main` and `beta-testing` deliberately; don't confuse a healthy build with verified app behavior. No routine destructive tests on live personal budgets. Always separate verified behavior from assumptions/known limitations.

**Delivery preferences:** Provide complete copy-paste-ready files or exact patch commands, list changed paths, give Vercel Preview links for testing and explain Supabase changes in exact numbered steps when unavoidable. Keep the user in control of infrastructure, production and financial data. Work stage by stage with explicit PASS/FAIL test checklists.

## Appendix A — Complete current repository text sources

**Source pin:** `main@8f80adff1b16792c92bb86c72b53776f84146240`. Each entry below contains the full contents of one text file at this commit, with no removed function bodies. `config.js` is the sole intentional redaction: its publishable key was replaced by a clearly marked no-secret token. Files with binary image data are linked in Section 2.

### `.github/workflows/beta-reliability.yml`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/.github/workflows/beta-reliability.yml)

``````yaml
name: Penvoria beta reliability tests

on:
  push:
    branches: [beta-testing]
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Check out source
        uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
        with:
          persist-credentials: false
      - name: Install Node.js
        uses: actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020 # v4.4.0
        with:
          node-version: '22'
      - name: Syntax checks
        run: |
          set -euo pipefail
          for file in *.js tests/*.cjs; do node --check "$file"; done
      - name: Node regression tests
        run: node --test tests/*.test.cjs
``````

### `.github/workflows/verify.yml`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/.github/workflows/verify.yml)

``````yaml
name: Penvoria checks
on:
  push:
  pull_request:
jobs:
  tests:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
      - name: Check JavaScript syntax
        run: |
          for file in *.js; do node --check "$file"; done
      - name: Run regression tests
        run: node --test tests/*.test.cjs
``````

### `.gitignore`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/.gitignore)

``````text
# Keep private financial data out of the public repository.
penvoria-backup-*.json
penvoria-????-??-before-delete.json
*financial*backup*.json
backups/
exports/
*.private.json
.env
.env.*
!.env.example
node_modules/
.DS_Store
Thumbs.db
``````

### `README.md`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/README.md)

``````markdown
# Penvoria — Personal Finance

Penvoria is a responsive, installable personal-finance PWA for monthly budgets in **MVR**. Live: https://penvoria.vercel.app/

## Features

- Overview: financial dashboard, budget warnings and trends.
- Planning: income, needs allocations, savings, and copy previous month's plan.
- Spending: quick expense entry, category allocations, search and filters.
- History: month-by-month records and permanent deletion with optional JSON backup. **There is no deleted-month restore feature.**
- Recurring: grouped templates under Bills & Payments, Expected Income, Planned Savings, and Other Allocations. Needs templates such as Phone Bill remain under Other Allocations until explicitly reclassified as a monthly bill. Grouping preserves saved types, paused templates, and future templates. No automatic entries or payments.
- Upcoming bills (v1.4 Phase 2): bill payment status comes only from explicitly linked Spending expenses in the selected month. Link existing expenses, record new payments, handle partial payments, and unlink without deleting an expense. No automatic transactions, no new database tables; monthly revision checks still protect syncing.
- Spending insights (v1.7 beta): focused selected-month spending analytics, month-on-month comparisons, last-six-month expense trend, category changes versus previous month, allocation usage, and top spending days. Read-only, no new database or automatic entries. Access via desktop sidebar or Spending/History shortcuts on iPhone.
- Savings goals (v1.6 beta): goals in the originating monthly budget JSON, target/deadline/archiving, progress from actually transferred Savings entries explicitly linked to a goal. Deleting the originating monthly budget also deletes goal definitions; archived goals keep historical transfers. No new Supabase tables.
- Bills calendar UI polish: calendar now appears immediately under the Recurring page heading with clearer status legends, bill counts, larger touch targets, and mobile-friendly date detail panel. The current beta no longer has a standalone Bill Reminders panel on Overview; if one is visible, refresh and ensure the newest preview deployment is open.
- Bills calendar & reminders (v1.5 beta): themed selected-month calendar in Recurring, with day-by-day bill amounts and statuses. Overview uses ONE Upcoming Bills & Payments section with integrated overdue/due-soon labels, prioritized current-month bills, and near-term next-month reminders (no duplicate reminders panel). Local, in-app only; no push notifications, new database tables, or automatic writes.
- Export financial reports to CSV/PDF or JSON backup.
- Supabase email authentication, month revision checks, local recovery drafts, and cross-device monthly budget refresh.
- Installable mobile PWA, iPhone navigation, update prompts and offline status.

## Run locally

Use an HTTP server rather than opening the HTML file directly:

```powershell
cd D:\penvoria-v1.4
python -m http.server 5500
```

Visit http://localhost:5500. Set permitted Supabase authentication redirect URLs when testing localhost sign-in.

## Tests

Node.js 22+ is needed; no npm install required:

```powershell
node --test tests/*.test.cjs
```

GitHub Actions also validates JavaScript syntax and runs tests on pushes/pull requests. These tests do not verify the live database, Supabase RLS, or real iPhone PWA behavior.

## Data safety and security

Financial records are stored in Supabase `monthly_budgets` and `recurring_templates`. **Verify Row Level Security (RLS)** for both tables and all operations in the Supabase dashboard, using policies restricted to the signed-in owner. The public client `config.js` contains a publishable/anon key; never include a service-role or private secret in browser code.

Monthly edits use revision checks to detect changes on other devices. The one-editor lock only covers tabs in the same browser. Unsynced draft records can be stored in readable local browser storage; use a trusted device. Confirm *All changes saved* before logging out, force-closing or applying an update.

Export backups **outside the Git repository**. `.gitignore` prevents common backup filenames from being accidentally added, but cannot remove records from previous commits. Any financial export previously pushed to a public repository should be treated as publicly exposed until repository history is separately cleaned.

## Offline behavior

Opening/reloading the app requires network access. The service worker shows the offline page when navigation fails and does not cache Supabase responses or financial data. A temporarily interrupted editing session can keep pending changes as local recovery drafts for retry; do not clear browser storage while edits are unsynced. This is **not** a fully offline-first app.

## Release process

Work on a branch, test using disposable records on a Preview deployment, then merge into `main`. Preview and production may share a Supabase database. Bump `CACHE_NAME` in `sw.js` when releasing PWA changes.
``````

### `STAGE1-QA.md`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/STAGE1-QA.md)

``````markdown
# Penvoria Stage 1 — Reliability Verification

Scope: beta-testing only. Do not merge to main until regression tests and signed-in checks pass.

## Delivered
- Fail-closed guard for deleting creation months that contain savings goals, including archived goals.
- Re-check the fetched cloud month before the revision-qualified delete; avoids silently removing a goal unknown to the local snapshot.
- Goal dependency tests and mocked revision-checked Supabase writer tests.
- GitHub Actions syntax / Node test workflow for beta-testing.
- PWA cache version bumped to deliver the new safety module.

## Automated verification
GitHub Actions: `Penvoria beta reliability tests`
Local: `node --test tests/*.test.cjs`.
The Vercel READY status proves deployment success but is not a substitute for a passing Node test run.

## Signed-in manual checks (use existing account, no destructive tests on valuable records)
1. Sign in on beta preview. Check that "All changes saved" is shown.
2. On History, try Delete month on a month *containing a savings goal*.
   Expected: blocked with a clear safety message, including archived goals. No cloud changes.
3. For a month without goals, open Delete month, then Cancel.
   Expected: confirm dialog opens normally; data remains unchanged.
4. Compare Savings Goals and linked transfers on mobile and desktop.
5. On one device, make a small reversible edit in a month safe to test; wait for All changes saved.
   Refresh the second device and confirm it sees the edit. Undo after confirmation.
6. If a real sync conflict is reported, use Review sync conflict, download both copies,
   and resolve manually. Do not force a conflict on meaningful financial records.
7. Check the iPhone installed PWA receives the new version and that navigation,
   calendar, forms and close buttons work.

## Database read-only security review (2026-11-10)
- `monthly_budgets` and `recurring_templates`: RLS enabled.
- Owner-scoped SELECT, INSERT, UPDATE, DELETE policies present.
- Supabase security advisor warning: leaked-password protection disabled.
  Enable through Supabase Auth settings after reviewing the account impact.
  https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection

## Remaining for Stage 1 release signoff
- Confirm the GitHub Actions test job succeeds.
- Complete signed-in cross-device and iPhone checks.
- Verify PWA update with no unsynced draft.
- Do not treat build status or an empty server log as evidence of Supabase client correctness.
``````

### `app.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/app.js)

``````javascript
"use strict";

// Penvoria personal finance application
const STORAGE = "velmora-preview-v1";

const $ = (selector) => document.querySelector(selector);

const CATEGORIES = [
  "Rent / Housing",
  "Utilities / Bills",
  "Phone / Internet",
  "Groceries",
  "Food / Dining",
  "Transport / Fuel",
  "Gym / Fitness",
  "Subscriptions",
  "Credit Cards",
  "Loans / Repayments",
  "Healthcare",
  "Insurance",
  "Shopping",
  "Entertainment",
  "Family",
  "Education",
  "Travel",
  "Other / Custom",
];

const ESSENTIAL = new Set([
  "Rent / Housing",
  "Utilities / Bills",
  "Phone / Internet",
  "Groceries",
  "Transport / Fuel",
  "Credit Cards",
  "Loans / Repayments",
  "Healthcare",
  "Insurance",
]);

const money = (amount) =>
  "MVR " +
  Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

const todayMonth = () => {
  const now = new Date();
  const year = now.getFullYear();
  const monthNumber = String(now.getMonth() + 1).padStart(2, "0");

  return `${year}-${monthNumber}`;
};

const monthLabel = (value) =>
  new Date(`${value}-01T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

const total = (items, key = "amount") =>
  items.reduce((sum, item) => sum + Number(item[key] || 0), 0);

const round = (value) => Math.round(Number(value) * 100) / 100;

const makeId = () => crypto.randomUUID();

function load() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE));

    if (stored && stored.months) {
      return stored;
    }
  } catch (error) {
    console.error("Could not read saved data:", error);
  }

  return { months: {} };
}

let state = load();
let month = todayMonth();
let view = "dashboard";
let editing = null;

function save() {
  // Save into the authenticated Supabase account.
  if (window.penvoriaCloud && window.penvoriaCloud.ready) {
    window.penvoriaCloud.queueSave(month, data());
  }
}

function data(selectedMonth = month) {
  if (!state.months[selectedMonth]) {
    state.months[selectedMonth] = {
      income: [],
      needs: [],
      expenses: [],
      savings: [],
      goals: [],
    };
  }

  const record = state.months[selectedMonth];

  for (const key of ["income", "needs", "expenses", "savings", "goals"]) {
    if (!Array.isArray(record[key])) {
      record[key] = [];
    }
  }

  return record;
}

// ==========================================
// CATEGORY HELPERS
// ==========================================

function categoryOf(item, type) {
  const original =
    type === "needs" ? item.category || item.title : item.category;

  return CATEGORIES.includes(original) ? original : "Other / Custom";
}

function categoryName(item, type) {
  const chosen = categoryOf(item, type);

  if (chosen !== "Other / Custom") {
    return chosen;
  }

  return (
    item.customCategory ||
    (type === "needs" ? item.title : item.category) ||
    "Other / Custom"
  );
}

function isNeed(expense) {
  const expenseCategory = categoryName(expense, "expenses");

  return data().needs.some(
    (need) => categoryName(need, "needs") === expenseCategory,
  );
}

// ==========================================
// FINANCIAL CALCULATIONS
// ==========================================

function totals(record) {
  // Planned amounts.
  const income = total(record.income);
  const needBudget = total(record.needs);
  const savings = total(record.savings);
  const expenses = total(record.expenses);

  // Actual amounts.
  // Legacy income entries default to received.
  const incomeReceived = round(
    record.income.reduce(
      (sum, item) => sum + Number(item.received ?? item.amount ?? 0),
      0,
    ),
  );

  const savingsTransferred = round(
    record.savings.reduce(
      (sum, item) => sum + Number(item.transferred ?? 0),
      0,
    ),
  );

  const cashRemainder = round(incomeReceived - expenses - savingsTransferred);

  const savingsStillToTransfer = round(savings - savingsTransferred);

  // Combine allocations in matching categories.
  const allocations = new Map();

  record.needs.forEach((need) => {
    const category = categoryName(need, "needs");

    allocations.set(
      category,
      round((allocations.get(category) || 0) + Number(need.amount || 0)),
    );
  });

  // Calculate expenses per category.
  const spentByCategory = new Map();

  record.expenses.forEach((expense) => {
    const category = categoryName(expense, "expenses");

    spentByCategory.set(
      category,
      round((spentByCategory.get(category) || 0) + Number(expense.amount || 0)),
    );
  });

  let needsActual = 0;
  let coveredByNeeds = 0;
  let overBudget = 0;

  const categoryBudgets = [];

  allocations.forEach((planned, category) => {
    const spent = round(spentByCategory.get(category) || 0);

    const covered = Math.min(planned, spent);
    const excess = Math.max(0, spent - planned);

    needsActual += spent;
    coveredByNeeds += covered;
    overBudget += excess;

    categoryBudgets.push({
      category,
      planned,
      spent,
      remaining: round(planned - spent),
      covered,
      excess,
    });
  });

  // Unallocated expenses and overspending.
  const otherActual = round(expenses - coveredByNeeds);

  const spendingBudget = round(income - needBudget - savings);

  const remaining = round(spendingBudget - otherActual);

  return {
    income,
    incomeReceived,
    needBudget,
    savings,
    savingsTransferred,
    savingsStillToTransfer,
    cashRemainder,
    expenses,
    needsActual: round(needsActual),
    otherActual,
    overBudget: round(overBudget),
    coveredByNeeds: round(coveredByNeeds),
    spendingBudget,
    remaining,
    needsRemaining: round(needBudget - needsActual),
    plannedFree: spendingBudget,
    categoryBudgets,
  };
}

// ==========================================
// DISPLAY HELPERS
// ==========================================

function stat(label, value, description, symbol = "◈", css = "") {
  return `
    <article class="stat">
      <div class="stat-top">
        <span>${escapeHtml(label)}</span>
        <span class="stat-icon">${symbol}</span>
      </div>

      <div class="stat-value ${css}">
        ${money(value)}
      </div>

      <div class="stat-foot">
        ${escapeHtml(description)}
      </div>
    </article>
  `;
}

function actionButtons(type, item) {
  return `
    <button
      class="mini-btn"
      data-edit="${type}"
      data-id="${escapeHtml(item.id)}"
    >
      Edit
    </button>

    <button
      class="mini-btn danger"
      data-delete="${type}"
      data-id="${escapeHtml(item.id)}"
    >
      Delete
    </button>
  `;
}

function entryTable(items, type) {
  if (!items.length) {
    return `
      <div class="empty">
        <strong>No entries yet</strong>
        Add your first entry for this month.
      </div>
    `;
  }

  const headings =
    type === "needs"
      ? ["Category", "Monthly plan", "Actions"]
      : ["Description", "Category / date", "Amount", "Actions"];

  const rows = items
    .slice()
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .map((item) => {
      if (type === "needs") {
        return `
          <tr>
            <td>
              <b>${escapeHtml(categoryName(item, type))}</b>
            </td>

            <td class="amount">
              ${money(item.amount)}
            </td>

            <td>${actionButtons(type, item)}</td>
          </tr>
        `;
      }

      const meta =
        type === "expenses"
          ? `${escapeHtml(categoryName(item, type))}
             · ${escapeHtml(item.date || "")}
             · ${isNeed(item) ? "Essential" : "Other"}`
          : escapeHtml(item.date || "");

      return `
        <tr>
          <td>
            <b>${escapeHtml(item.title)}</b>
          </td>

          <td>${meta}</td>

          <td class="amount">
            ${money(item.amount)}
          </td>

          <td>${actionButtons(type, item)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="table-wrap">
      <table class="data">
        <thead>
          <tr>
            ${headings.map((heading) => `<th>${heading}</th>`).join("")}
          </tr>
        </thead>

        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function compactEntries(items, type) {
  if (!items.length) {
    return `
      <div class="empty">
        No entries yet. Use the Add button to get started.
      </div>
    `;
  }

  const sorted = [...items].sort((a, b) =>
    (b.date || "").localeCompare(a.date || ""),
  );

  return `
    <div class="compact-list">
      ${sorted
        .map((item) => {
          const heading =
            type === "needs"
              ? categoryName(item, "needs")
              : item.title || categoryName(item, type);

          const subtitle =
            type === "needs"
              ? "Monthly allocation"
              : type === "expenses"
                ? `${categoryName(item, "expenses")} · ${item.date || ""}`
                : item.date || "Monthly entry";

          return `
            <div class="compact-entry">
              <div class="compact-entry-info">
                <strong>${escapeHtml(heading)}</strong>
                <small>${escapeHtml(subtitle)}</small>
              </div>

              <div class="compact-entry-side">
                <strong class="compact-amount">
                  ${money(item.amount)}
                </strong>

                <div class="compact-actions">
                  <button
                    class="mini-btn"
                    data-edit="${type}"
                    data-id="${escapeHtml(item.id)}"
                    type="button"
                  >
                    Edit
                  </button>

                  <button
                    class="mini-btn danger"
                    data-delete="${type}"
                    data-id="${escapeHtml(item.id)}"
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

// ==========================================
// OVERVIEW
// ==========================================

function overview(record, values) {
  const {
    income,
    incomeReceived,
    needBudget,
    savings,
    savingsTransferred,
    cashRemainder,
    spendingBudget,
    otherActual,
    remaining,
    needsActual,
  } = values;

  const allocated = needBudget + savings;

  const allocatedPercent =
    income > 0 ? Math.min(100, (allocated / income) * 100) : 0;

  const spentPercent =
    spendingBudget > 0
      ? Math.min(100, (otherActual / spendingBudget) * 100)
      : 0;

  const latestExpenses = record.expenses.slice();

  return `
    <div class="cards">
      ${stat("Monthly income", income, "Total income recorded", "↗")}

      ${stat("Planned needs", needBudget, "Money reserved for essentials", "▤")}

      ${stat("Planned savings", savings, "Savings allocations", "◇")}

      ${stat(
        "General budget left",
        remaining,
        "After allocations and other spending",
        "◈",
        remaining < 0 ? "negative" : "positive",
      )}
    </div>

    <!-- Planned vs Actual -->
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Planned vs. actual</h2>

          <p class="panel-sub">
            Compare allocations with money actually
            received, paid, or transferred.
          </p>
        </div>
      </div>

      <div class="history-list">
        <div class="history-row">
          <span>Planned income</span>
          <b>${money(income)}</b>
        </div>

        <div class="history-row">
          <span>Income actually received</span>
          <b>${money(incomeReceived)}</b>
        </div>

        <div class="history-row">
          <span>
            Needs allocated / expenses paid
            in matching categories
          </span>

          <b>
            ${money(needBudget)} /
            ${money(needsActual)}
          </b>
        </div>

        <div class="history-row">
          <span>
            Savings planned / actually transferred
          </span>

          <b>
            ${money(savings)} /
            ${money(savingsTransferred)}
          </b>
        </div>

        <div class="history-row">
          <span>Total expenses recorded</span>
          <b>${money(values.expenses)}</b>
        </div>

        <div class="history-row balance-row">
          <span>
            <b>Actual monthly cash remainder</b>
          </span>

          <b class="${cashRemainder < 0 ? "negative" : "positive"}">
            ${money(cashRemainder)}
          </b>
        </div>
      </div>

      <p class="hint" style="margin:14px 0 0">
        Received income minus recorded expenses
        and completed savings transfers.
        This excludes opening balances and is not
        your bank-account balance.
      </p>
    </section>

    <div class="dashboard-grid">
      <div>
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2>Monthly budget overview</h2>

              <p class="panel-sub">
                How your income is allocated
              </p>
            </div>
          </div>

          <div class="planning-summary">
            <div class="history-row">
              <span>Monthly income</span>
              <b>${money(income)}</b>
            </div>

            <div class="history-row">
              <span>Needs & monthly budgets</span>
              <b>${money(needBudget)}</b>
            </div>

            <div class="history-row">
              <span>Savings allocation</span>
              <b>${money(savings)}</b>
            </div>

            <div class="history-row">
              <span>Available spending budget</span>
              <b>${money(spendingBudget)}</b>
            </div>

            <div class="history-row">
              <span>Other expenses</span>
              <b>${money(otherActual)}</b>
            </div>

            <div class="history-row balance-row">
              <span>
                <b>General budget remaining</b>
              </span>

              <b class="${remaining < 0 ? "negative" : "positive"}">
                ${money(remaining)}
              </b>
            </div>
          </div>
        </section>

        <section class="panel">
          <h2>Recent spending</h2>

          <p class="panel-sub">
            Your latest non-essential expenses
          </p>

          ${
            latestExpenses.length
              ? `
                <div class="history-list">
                  ${latestExpenses
                    .map(
                      (item) => `
                        <div class="history-row">
                          <span>
                            <b>${escapeHtml(item.title)}</b>

                            <div class="muted">
                              ${escapeHtml(categoryName(item, "expenses"))}

                              · ${escapeHtml(item.date || "")}
                            </div>
                          </span>

                          <b>${money(item.amount)}</b>
                        </div>
                      `,
                    )
                    .join("")}
                </div>
              `
              : `
                <div class="empty">
                  No other expenses recorded this month.
                </div>
              `
          }
        </section>
      </div>

      <div>
        <section class="panel">
          <h2>Income allocation</h2>

          <p class="panel-sub">
            Needs and savings reserved
          </p>

          <div class="kpi">
            ${allocatedPercent.toFixed(1)}%
          </div>

          <div class="progress">
            <div
              class="fill"
              style="width:${allocatedPercent}%"
            ></div>
          </div>

          <div class="flex-between">
            <span class="muted">Reserved</span>
            <b>${money(allocated)}</b>
          </div>
        </section>

        <section class="panel">
          <h2>Spending progress</h2>

          <p class="panel-sub">
            Other expenses versus spending budget
          </p>

          <div class="kpi">
            ${money(otherActual)}
          </div>

          <div class="progress">
            <div
              class="fill"
              style="width:${spentPercent}%"
            ></div>
          </div>

          <div class="flex-between">
            <span class="muted">Budget left</span>

            <b class="${remaining < 0 ? "negative" : "positive"}">
              ${money(remaining)}
            </b>
          </div>
        </section>

        <section class="panel">
          <h2>Needs tracking</h2>

          <p class="panel-sub">
            Actual essential payments recorded previously
          </p>

          <div class="flex-between">
            <span class="muted">Recorded as paid</span>
            <b>${money(needsActual)}</b>
          </div>

          <div class="flex-between">
            <span class="muted">Needs allocation</span>
            <b>${money(needBudget)}</b>
          </div>
        </section>
      </div>
    </div>
  `;
}

// ==========================================
// COPY PREVIOUS MONTH
// ==========================================

function previousMonthKey(targetMonth) {
  const [year, monthNumber] = targetMonth.split("-").map(Number);

  const previous = new Date(Date.UTC(year, monthNumber - 2, 1));

  return previous.toISOString().slice(0, 7);
}

function moveEntryDateToMonth(originalDate, targetMonth) {
  const match = /^\d{4}-\d{2}-(\d{2})$/.exec(String(originalDate || ""));

  const requestedDay = match ? Number(match[1]) : 1;

  const year = Number(targetMonth.slice(0, 4));
  const monthNumber = Number(targetMonth.slice(5, 7));

  const lastDay = new Date(year, monthNumber, 0).getDate();

  const day = Math.min(Math.max(requestedDay, 1), lastDay);

  return `${targetMonth}-${String(day).padStart(2, "0")}`;
}

function copyPreviousMonthPlanning() {
  if (!window.penvoriaCloud?.ready) {
    alert("Wait for your cloud data to finish loading.");
    return;
  }

  const targetMonth = month;
  const sourceMonth = previousMonthKey(targetMonth);

  const source = state.months[sourceMonth];

  const types = ["income", "needs", "savings"];

  const hasSourcePlanning =
    source &&
    types.some(
      (type) => Array.isArray(source[type]) && source[type].length > 0,
    );

  if (!hasSourcePlanning) {
    alert(
      `There is no planning data to copy from ` + `${monthLabel(sourceMonth)}.`,
    );

    return;
  }

  const target = data(targetMonth);

  if (types.some((type) => target[type].length > 0)) {
    alert(
      `${monthLabel(targetMonth)} already has a plan. ` +
        `Copying is limited to months without income, ` +
        `needs, or savings entries.`,
    );

    return;
  }

  const confirmed = confirm(
    `Copy planning from ${monthLabel(sourceMonth)} ` +
      `to ${monthLabel(targetMonth)}?\n\n` +
      `Income: ${source.income?.length || 0} entries\n` +
      `Needs: ${source.needs?.length || 0} allocations\n` +
      `Savings: ${source.savings?.length || 0} entries\n\n` +
      `Expenses will not be copied. ` +
      `Existing expenses will be preserved.`,
  );

  if (!confirmed) return;

  for (const type of types) {
    target[type] = (source[type] || []).map((item) => {
      const copy = {
        ...item,
        id: makeId(),
      };

      // Copied plans are not confirmed recurring entries.
      delete copy.recurringTemplateId;

      // New month: reset actual activity.
      if (type === "income") {
        copy.received = 0;
      }

      if (type === "savings") {
        copy.transferred = 0;
      }

      if (type !== "needs") {
        copy.date = moveEntryDateToMonth(item.date, targetMonth);
      }

      return copy;
    });
  }

  // Existing expenses are not changed.
  save();
  render();

  alert(
    `Planning copied to ${monthLabel(targetMonth)}. ` +
      `Review all planned amounts.`,
  );
}

// ==========================================
// PLANNING
// ==========================================

function planning(record, values) {
  const { income, needBudget, savings, spendingBudget } = values;

  const paidNeeds = record.expenses.filter(isNeed);

  return `
    <div class="cards">
      ${stat("Total income", income, "Income available this month", "↗")}

      ${stat("Needs allocation", needBudget, "Reserved for essentials", "▤")}

      ${stat("Savings allocation", savings, "Money planned for savings", "◇")}

      ${stat(
        "Available to spend",
        spendingBudget,
        "After needs and savings",
        "◈",
        spendingBudget < 0 ? "negative" : "positive",
      )}
    </div>

    <!-- Copy previous month's plan -->
    <section class="panel copy-month-panel">
      <div class="panel-head">
        <div>
          <h2>Start with last month's plan</h2>

          <p class="panel-sub">
            Copy income, needs and savings from
            ${monthLabel(previousMonthKey(month))}.
            Expenses are never copied.
          </p>
        </div>

        <button
          class="secondary"
          type="button"
          data-copy-previous
        >
          Copy previous month
        </button>
      </div>
    </section>

    <!-- Income -->
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>1. Monthly income</h2>

          <p class="panel-sub">
            Add your salary, bonuses and other income.
          </p>
        </div>

        <button
          class="secondary"
          data-add="income"
        >
          + Add income
        </button>
      </div>

      ${entryTable(record.income, "income")}
    </section>

    <!-- Needs -->
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>2. Needs & monthly budgets</h2>

          <p class="panel-sub">
            Allocate money for essential monthly costs.
          </p>
        </div>

        <button
          class="secondary"
          data-add="needs"
        >
          + Add need
        </button>
      </div>

      ${entryTable(record.needs, "needs")}

      <div class="planning-total">
        <span>Total needs allocated</span>
        <strong>${money(needBudget)}</strong>
      </div>

      ${
        paidNeeds.length
          ? `
            <h3 class="comparison-title">
              Previously recorded essential payments
            </h3>

            <p class="panel-sub">
              These payments stay in your history.
              They are not deducted again from
              your discretionary spending budget.
            </p>

            ${entryTable(paidNeeds, "expenses")}
          `
          : ""
      }
    </section>

    <!-- Savings -->
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>3. Savings allocation</h2>

          <p class="panel-sub">
            Plan how much money to set aside each month.
          </p>
        </div>

        <button
          class="secondary"
          data-add="savings"
        >
          + Add savings
        </button>
      </div>

      ${entryTable(record.savings, "savings")}

      <div class="planning-total">
        <span>Total savings allocated</span>
        <strong>${money(savings)}</strong>
      </div>

      <div class="planning-total">
        <span>Actually transferred to savings</span>
        <strong>
          ${money(values.savingsTransferred)}
        </strong>
      </div>

      <div class="planning-total">
        <span>Still planned for transfer</span>
        <strong>
          ${money(values.savingsStillToTransfer)}
        </strong>
      </div>
    </section>

    <!-- Planning result -->
    <section class="panel plan-result">
      <div class="panel-head">
        <div>
          <h2>Monthly planning result</h2>

          <p class="panel-sub">
            What remains after your allocations
          </p>
        </div>
      </div>

      <div class="planning-summary">
        <div class="history-row">
          <span>Monthly income</span>
          <b>${money(income)}</b>
        </div>

        <div class="history-row">
          <span>Needs & monthly budgets</span>
          <b>− ${money(needBudget)}</b>
        </div>

        <div class="history-row">
          <span>Planned savings</span>
          <b>− ${money(savings)}</b>
        </div>

        <div class="history-row balance-row">
          <span>
            <b>Available spending budget</b>
          </span>

          <b class="${spendingBudget < 0 ? "negative" : "positive"}">
            ${money(spendingBudget)}
          </b>
        </div>
      </div>

      ${
        spendingBudget < 0
          ? `
            <p class="budget-warning">
              Your needs and savings allocations
              exceed your monthly income.
              Review your plan.
            </p>
          `
          : ""
      }
    </section>
  `;
}

// ==========================================
// SPENDING
// ==========================================

function spending(record, values) {
  const {
    spendingBudget,
    otherActual,
    remaining,
    expenses,
    categoryBudgets,
    overBudget,
  } = values;

  const usedPercent =
    spendingBudget > 0
      ? Math.min(100, (otherActual / spendingBudget) * 100)
      : 0;

  const unallocatedExpenses = record.expenses.filter((expense) => {
    const category = categoryName(expense, "expenses");

    return !categoryBudgets.some((budget) => budget.category === category);
  });

  const unallocatedTotal = total(unallocatedExpenses);

  const allocationCards = categoryBudgets
    .map((budget) => {
      const { category, planned, spent, remaining: categoryRemaining } = budget;

      const percentage =
        planned > 0 ? Math.min(100, (spent / planned) * 100) : 0;

      // Budget warning thresholds.
      const isOver = categoryRemaining < 0;

      const isLimit = planned > 0 && spent >= planned && !isOver;

      const isNear =
        planned > 0 && spent >= planned * 0.8 && !isLimit && !isOver;

      const budgetStatus = isOver
        ? "Over budget"
        : isLimit
          ? "Limit reached"
          : isNear
            ? "Approaching limit"
            : "Allocated";

      const budgetClass =
        isOver || isLimit ? "over" : isNear ? "approaching" : "";

      return `
      <div class="allocation-card">

        <div class="allocation-top">
          <div>
            <h3>${escapeHtml(category)}</h3>
            <p class="muted">
              Monthly allocation
            </p>
          </div>

          <span class="allocation-status ${budgetClass}">
            ${budgetStatus}
          </span>
        </div>

        <div class="allocation-amounts">
          <div>
            <span>Allocated</span>
            <strong>${money(planned)}</strong>
          </div>

          <div>
            <span>Spent</span>
            <strong>${money(spent)}</strong>
          </div>

          <div>
            <span>
              ${isOver ? "Over by" : "Remaining"}
            </span>

            <strong class="${isOver ? "negative" : "positive"}">
              ${money(isOver ? Math.abs(categoryRemaining) : categoryRemaining)}
            </strong>
          </div>
        </div>

        <div class="progress">
          <div
            class="fill ${isOver ? "over-fill" : ""}"
            style="width:${percentage}%"
          ></div>
        </div>

        <div class="allocation-bottom">
          <span>
            ${percentage.toFixed(1)}% used
          </span>

          <span>
            ${
              isOver
                ? "Excess charged to general budget"
                : "Available for this category"
            }
          </span>
        </div>

        ${
          isNear || isLimit || isOver
            ? `
              <p class="allocation-inline-alert ${
                isNear ? "approaching" : "critical"
              }">
                ${
                  isOver
                    ? `Over budget by ${money(
                        Math.abs(categoryRemaining),
                      )}. Excess is charged to the general budget.`
                    : isLimit
                      ? "Category budget fully used."
                      : `Approaching your limit. ${money(
                          categoryRemaining,
                        )} remaining.`
                }
              </p>
            `
            : ""
        }

      </div>
    `;
    })
    .join("");

  return `
    <!-- General spending summary -->
    <div class="cards">
      ${stat(
        "General spending budget",
        spendingBudget,
        "After planning allocations",
        "▤",
      )}

      ${stat("Total expenses", expenses, "All recorded payments", "↙")}

      ${stat(
        "General budget used",
        otherActual,
        "Unallocated expenses + overages",
        "◇",
      )}

      ${stat(
        "General balance left",
        remaining,
        "Available discretionary money",
        "◈",
        remaining < 0 ? "negative" : "positive",
      )}
    </div>

    <!-- General budget progress -->
    <section class="panel">
      <h2>General spending budget</h2>

      <p class="panel-sub">
        This budget covers expenses without
        allocations and any category overspending.
      </p>

      <div class="flex-between">
        <b>${money(otherActual)} used</b>

        <span class="muted">
          ${money(spendingBudget)} starting budget
        </span>
      </div>

      <div class="progress">
        <div
          class="fill ${remaining < 0 ? "over-fill" : ""}"
          style="width:${usedPercent}%"
        ></div>
      </div>

      <div class="flex-between">
        <span class="muted">
          General budget remaining
        </span>

        <b class="${remaining < 0 ? "negative" : "positive"}">
          ${money(remaining)}
        </b>
      </div>

      ${
        spendingBudget < 0
          ? `
            <p class="budget-warning">
              Your planned needs and savings
              already exceed your monthly income.
            </p>
          `
          : ""
      }

      ${
        remaining < 0
          ? `
            <p class="budget-warning">
              Your available spending budget
              has been exceeded.
            </p>
          `
          : ""
      }
    </section>

    <!-- Needs allocations -->
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Planned allocations</h2>

          <p class="panel-sub">
            Expenses automatically reduce their
            matching category budgets.
          </p>
        </div>
      </div>

      ${
        categoryBudgets.length
          ? `
            <div class="allocation-grid">
              ${allocationCards}
            </div>
          `
          : `
            <div class="empty">
              No allocations yet.
              Go to Planning to create your
              monthly category budgets.
            </div>
          `
      }
    </section>

    <!-- Spending breakdown -->
    <section class="panel">
      <h2>General budget deductions</h2>

      <p class="panel-sub">
        These are the amounts deducted from
        your general spending budget.
      </p>

      <div class="history-list">
        <div class="history-row">
          <span>Expenses without allocations</span>
          <b>${money(unallocatedTotal)}</b>
        </div>

        <div class="history-row">
          <span>Over-budget category expenses</span>
          <b>${money(overBudget)}</b>
        </div>

        <div class="history-row balance-row">
          <span>
            <b>Total general budget used</b>
          </span>

          <b>${money(otherActual)}</b>
        </div>
      </div>
    </section>

    <!-- All expense transactions -->
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>All expenses</h2>

          <p class="panel-sub">
            Record a transaction and choose its
            category. Matching allocations update
            automatically.
          </p>
        </div>

        <button
          class="secondary"
          data-add="expenses"
        >
          + Add expense
        </button>
      </div>

      ${entryTable(record.expenses, "expenses")}
    </section>
  `;
}

function regularSection(type, record, values) {
  const isIncome = type === "income";

  return `
    <div class="cards" style="margin-bottom:18px">
      ${stat(
        isIncome ? "Total income" : "Total savings",
        values[type],
        monthLabel(month),
      )}

      ${stat(
        "Remaining balance",
        values.remaining,
        "After expenses and savings",
      )}
    </div>

    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>
            ${isIncome ? "Income sources" : "Savings contributions"}
          </h2>

          <p class="panel-sub">
            ${
              isIncome
                ? "Record salary, bonuses and other earnings."
                : "Record money actually set aside."
            }
          </p>
        </div>

        <button
          class="secondary"
          data-add="${type}"
        >
          + Add
        </button>
      </div>

      ${entryTable(record[type], type)}
    </section>
  `;
}

// ==========================================
// MONTHLY HISTORY
// ==========================================

function history() {
  const months = Object.keys(state.months)
    .filter((key) => {
      const record = state.months[key];

      return (
        !!window.penvoriaCloud?.versions?.[key] ||
        !!window.penvoriaCloud?.drafts?.[key] ||
        ["income", "needs", "expenses", "savings"].some(
          (type) => Array.isArray(record?.[type]) && record[type].length > 0,
        )
      );
    })
    .sort()
    .reverse();

  return `
    <section class="panel">
      <h2>Monthly history</h2>

      <p class="panel-sub">
        View previously recorded months.
      </p>

      <div class="history-list">
        ${months
          .map((key) => {
            const values = totals(data(key));

            return `
              <div class="history-row">
                <div>
                  <b>${monthLabel(key)}</b>

                  <div class="muted">
                    Income ${money(values.income)}
                    · Expenses ${money(values.expenses)}
                    · Planned savings ${money(values.savings)}
                    · Transferred ${money(values.savingsTransferred)}
                  </div>
                </div>

                <div>
                  <b>${money(values.remaining)}</b>

                  <button
                    class="mini-btn"
                    data-month="${key}"
                  >
                    Open →
                  </button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

// ==========================================
// PAGE RENDERING
// ==========================================

const viewNames = {
  dashboard: "Overview",
  planning: "Planning",
  spending: "Spending",
  history: "Monthly history",
  goals: "Savings goals",
  insights: "Spending insights",
};

function render() {
  const record =
    view === "history"
      ? state.months[month] || {
          income: [],
          needs: [],
          expenses: [],
          savings: [],
        }
      : data();

  const values = totals(record);

  $("#monthPicker").value = month;
  window.PenvoriaBudgetMonthPicker?.sync(month);
  $("#pageTitle").textContent = viewNames[view];
  $("#crumb").textContent = viewNames[view];

  $("#pageSubtitle").textContent =
    `Manage your finances for ${monthLabel(month)}.`;

  // Planning and Spending have their own Add buttons.
  $("#addBtn").hidden = view !== "spending";

  if (view === "dashboard") {
    $("#app").innerHTML = overview(record, values);
  } else if (view === "planning") {
    $("#app").innerHTML = planning(record, values);
  } else if (view === "spending") {
    $("#app").innerHTML = spending(record, values);
  } else if (view === "history") {
    $("#app").innerHTML = history();
  }

  // Desktop sidebar.
  document.querySelectorAll(".nav").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  // iPhone bottom navigation.
  document.querySelectorAll("[data-mobile-view]").forEach((button) => {
    const active = button.dataset.mobileView === view;

    button.classList.toggle("active", active);

    if (active) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  // Rendering does not trigger a cloud write.
}

// ==========================================
// FORM HELPERS
// ==========================================

function field(name, label, type, value, extra = "") {
  return `
    <div class="field">
      <label for="f_${name}">
        ${escapeHtml(label)}
      </label>

      <input
        id="f_${name}"
        name="${name}"
        type="${type}"
        value="${escapeHtml(value ?? "")}"
        ${extra}
        required
      >
    </div>
  `;
}

function categoryField(record, type) {
  const selected = record
    ? categoryOf(record, type)
    : type === "needs"
      ? "Groceries"
      : "Other / Custom";

  const custom = record ? categoryName(record, type) : "";

  return `
    <div class="field">
      <label for="f_category">
        Category
      </label>

      <select
        name="category"
        id="f_category"
      >
        ${CATEGORIES.map(
          (category) => `
            <option
              value="${escapeHtml(category)}"
              ${selected === category ? "selected" : ""}
            >
              ${escapeHtml(category)}
            </option>
          `,
        ).join("")}
      </select>
    </div>

    <div
      class="field"
      id="customCategoryRow"
      ${selected === "Other / Custom" ? "" : "hidden"}
    >
      <label for="f_customCategory">
        Custom category
      </label>

      <input
        id="f_customCategory"
        name="customCategory"
        maxlength="60"
        value="${escapeHtml(custom)}"
        placeholder="Enter category"
      >
    </div>
  `;
}

let scrollBeforeEntryModal = null;

// ==========================================
// ADD / EDIT MODAL
// ==========================================

function openModal(type, id = null, options = {}) {
  const billPrefill = type === "expenses" && !id && options.bill
    ? {
        title: options.bill.title,
        amount: options.bill.amount,
        category: options.bill.category,
        customCategory: options.bill.customCategory,
        date: options.bill.date,
      }
    : null;
  const record = id ? data()[type].find((item) => item.id === id) : billPrefill;

  if (id && !record) return;

  editing = {
    type,
    id,
    paymentBillId: billPrefill ? options.bill.id : null,
    paymentBillMonth: billPrefill ? month : null,
  };

  $("#modalTitle").textContent =
    (id ? "Edit " : "Add ") +
    {
      income: "income",
      needs: "needs budget",
      expenses: "expense",
      savings: "savings",
    }[type];

  let html = "";

  if (type === "needs") {
    html = categoryField(record, type);
  } else {
    html = field(
      "title",
      type === "income"
        ? "Income source"
        : type === "expenses"
          ? "Expense description"
          : "Savings note",
      "text",
      record?.title || "",
      'maxlength="80"',
    );
  }

  if (type === "expenses") {
    html += categoryField(record, type);
  }

  // Planned amount or transaction amount.
  html += field(
    "amount",
    type === "needs"
      ? "Monthly planned amount (MVR)"
      : type === "income"
        ? "Planned income (MVR)"
        : type === "savings"
          ? "Planned savings (MVR)"
          : "Amount (MVR)",
    "number",
    record?.amount ?? "",
    'min="0.01" step="0.01"',
  );

  // Income actually received.
  if (type === "income") {
    html += field(
      "received",
      "Income received so far (MVR)",
      "number",
      record ? (record.received ?? record.amount) : 0,
      'min="0" step="0.01"',
    );
  }

  // Savings actually transferred.
  if (type === "savings") {
    html += field(
      "transferred",
      "Actually transferred to savings (MVR)",
      "number",
      record?.transferred ?? 0,
      'min="0" step="0.01"',
    );
    html += window.PenvoriaGoals?.optionsHTML(
      record?.goalId || options.goalId || "", month
    ) || "";
  }

  if (type !== "needs") {
    const year = Number(month.slice(0, 4));
    const monthNumber = Number(month.slice(5, 7));

    const lastDay = new Date(year, monthNumber, 0).getDate();

    const defaultDate =
      todayMonth() === month
        ? `${month}-${String(new Date().getDate()).padStart(2, "0")}`
        : `${month}-01`;

    html += field(
      "date",
      "Date",
      "date",
      record?.date || defaultDate,
      `min="${month}-01" max="${month}-${lastDay}"`,
    );
  }

  $("#formFields").innerHTML = html;

  // Enhance the native date input with the themed calendar.
  window.PenvoriaDatePicker?.mount($("#formFields"));

  // Decimal keyboard on phones.
  $("#formFields")
    .querySelectorAll('input[type="number"]')
    .forEach((input) => {
      input.inputMode = "decimal";
    });

  const standaloneMobile = window.matchMedia(
    "(max-width: 700px) and (display-mode: standalone)",
  ).matches;

  // Remember where the user was before opening the form.
  if (standaloneMobile) {
    const main = document.querySelector(".main");
    scrollBeforeEntryModal = main?.scrollTop ?? 0;
  }

  $("#overlay").classList.remove("hidden");

  document.body.classList.add("modal-open");

  updateMobileModalViewport();

  const modalElement = document.querySelector("#overlay .modal");

  if (modalElement) {
    modalElement.scrollTop = 0;
  }

  if (type === "expenses" && !record) {
    updateSpendingType();
  }

  // Desktop-only autofocus.
  if (!window.matchMedia("(max-width: 700px)").matches) {
    $("#formFields input, #formFields select")?.focus({ preventScroll: true });
  }
}

function updateSpendingType() {
  // Category classification is handled
  // by the existing allocation system.
}

function closeModal() {
  const overlay = $("#overlay");

  if (overlay.classList.contains("hidden")) {
    return;
  }

  const previousScroll = scrollBeforeEntryModal;
  scrollBeforeEntryModal = null;

  // Dismiss the iPhone keyboard first.
  if (document.activeElement && overlay.contains(document.activeElement)) {
    document.activeElement.blur();
  }

  // Hide the form.
  overlay.classList.add("hidden");

  // Unlock background scrolling.
  document.body.classList.remove("modal-open");

  updateMobileModalViewport();

  editing = null;

  // Restore the original page position.
  if (previousScroll !== null) {
    requestAnimationFrame(() => {
      const main = document.querySelector(".main");

      if (main) {
        main.scrollTop = previousScroll;
      }
    });
  }
}

// ==========================================
// IPHONE KEYBOARD / VIEWPORT
// ==========================================

function updateMobileModalViewport() {
  const overlay = document.getElementById("overlay");

  if (!overlay) return;

  const mobile = window.matchMedia("(max-width: 700px)").matches;

  const opened = !overlay.classList.contains("hidden");

  // Clear previous inline positioning.
  for (const property of [
    "top",
    "left",
    "right",
    "bottom",
    "width",
    "height",
    "transform",
  ]) {
    overlay.style.removeProperty(property);
  }

  if (!mobile || !opened || !window.visualViewport) {
    overlay.style.removeProperty("--modal-visual-top");

    overlay.style.removeProperty("--modal-visual-height");

    return;
  }

  const viewport = window.visualViewport;

  overlay.style.setProperty(
    "--modal-visual-top",
    `${Math.max(0, Math.round(viewport.offsetTop))}px`,
  );

  overlay.style.setProperty(
    "--modal-visual-height",
    `${Math.round(viewport.height)}px`,
  );
}

window.visualViewport?.addEventListener("resize", updateMobileModalViewport);

window.addEventListener("resize", updateMobileModalViewport);

window.addEventListener("orientationchange", updateMobileModalViewport);

// ==========================================
// FORM EVENTS
// ==========================================

$("#formFields").addEventListener("change", (event) => {
  if (event.target.id === "f_category") {
    const isCustom = event.target.value === "Other / Custom";

    $("#customCategoryRow").hidden = !isCustom;

    updateSpendingType();
  }
});

$("#entryForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!editing) return;

  const formData = new FormData(event.currentTarget);

  const amount = round(formData.get("amount"));

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Enter a valid positive amount.");
    return;
  }

  const { type, id } = editing;
  if (editing.paymentBillId &&
      (type !== "expenses" || id || editing.paymentBillMonth !== month ||
       !window.PenvoriaRecurring?.canRecordPayment(editing.paymentBillId))) {
    alert("Payment tracking is unavailable. Close this form, wait for cloud sync, and try again.");
    return;
  }

  const record = {
    id: id || makeId(),
    amount,
  };

  // Actual received income.
  if (type === "income") {
    const received = Number(formData.get("received"));

    if (!Number.isFinite(received) || received < 0) {
      alert("Enter a valid received income amount.");
      return;
    }

    record.received = round(received);
  }

  // Actual savings transfers.
  if (type === "savings") {
    const transferred = Number(formData.get("transferred"));

    if (!Number.isFinite(transferred) || transferred < 0) {
      alert("Enter a valid transferred savings amount.");
      return;
    }

    record.transferred = round(transferred);

    const goalId = String(formData.get("goalId") || "");
    if (goalId && window.PenvoriaGoals?.validLink(goalId, month, id)) {
      record.goalId = goalId;
    } else if (goalId) {
      alert("That savings goal is unavailable for this month. Reopen the form.");
      return;
    }
  }

  if (type === "needs" || type === "expenses") {
    record.category = String(formData.get("category") || "Other / Custom");

    if (record.category === "Other / Custom") {
      record.customCategory = String(
        formData.get("customCategory") || "",
      ).trim();

      if (!record.customCategory) {
        alert("Enter a custom category.");
        return;
      }
    }
  }

  record.title =
    type === "needs"
      ? categoryName(record, "needs")
      : String(formData.get("title") || "").trim();

  if (!record.title) {
    alert("Enter a description.");
    return;
  }

  if (type !== "needs") {
    record.date = String(formData.get("date") || "");

    if (!record.date.startsWith(month + "-")) {
      alert("Select a date within the current month.");
      return;
    }
  }

  if (type === "expenses") {
    const previous = id ? data().expenses.find((item) => item.id === id) : null;

    record.type = previous && isNeed(previous) ? "need" : "other";
    if (!id && editing.paymentBillId) {
      record.recurringTemplateId = editing.paymentBillId;
    }
  }

  const list = data()[type];

  const index = id ? list.findIndex((item) => item.id === id) : -1;

  if (index >= 0) {
    // Retain recurrence marker when editing the monthly entry.
    if (list[index].recurringTemplateId) {
      record.recurringTemplateId = list[index].recurringTemplateId;
    }
    list[index] = record;
  } else {
    list.push(record);
  }

  // Save only after actual changes.
  save();

  closeModal();
  render();
});

$("#closeModal").onclick = closeModal;
$("#cancelBtn").onclick = closeModal;

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// ==========================================
// APPLICATION EVENTS
// ==========================================

$("#app").addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  if (button.hasAttribute("data-copy-previous")) {
    copyPreviousMonthPlanning();
    return;
  }

  if (button.dataset.add) {
    openModal(button.dataset.add);
  }

  if (button.dataset.edit) {
    openModal(button.dataset.edit, button.dataset.id);
  }

  if (button.dataset.delete) {
    if (confirm("Delete this entry?")) {
      const type = button.dataset.delete;

      data()[type] = data()[type].filter(
        (item) => item.id !== button.dataset.id,
      );

      save();
      render();
    }
  }

  if (button.dataset.month) {
    month = button.dataset.month;
    view = "dashboard";
    render();
  }
});

// Desktop navigation.
document.querySelectorAll("[data-view]").forEach((button) => {
  button.onclick = () => {
    view = button.dataset.view;

    $("#sidebar").classList.remove("open");

    render();
  };
});

// iPhone bottom navigation.
document.querySelectorAll("[data-mobile-view]").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedView = button.dataset.mobileView;

    view = selectedView;

    $("#sidebar").classList.remove("open");

    render();

    const standaloneMobile = window.matchMedia(
      "(max-width: 700px) and (display-mode: standalone)",
    ).matches;

    if (standaloneMobile) {
      document.querySelector(".main")?.scrollTo({
        top: 0,
        behavior: "instant",
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  });
});

$("#addBtn").onclick = () => {
  if (view === "spending") {
    openModal("expenses");
  }
};

$("#monthPicker").onchange = (event) => {
  const selected = event.target.value;

  if (/^\d{4}-(0[1-9]|1[0-2])$/.test(selected)) {
    month = selected;
    render();
  }
};

$("#menuBtn").onclick = () => {
  $("#sidebar").classList.toggle("open");
};

// Theme logic is managed by theme.js.
``````

### `bills-calendar-ui.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/bills-calendar-ui.js)

``````javascript
"use strict";
(function billsCalendarUiInit() {
  const root = document.getElementById("app");
  if (!root) return;
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let selectedDate = null;
  const safe = value => escapeHtml(value == null ? "" : String(value));
  const helpers = () => window.PenvoriaBillsCalendar;
  const recurring = () => window.PenvoriaRecurring;
  const scheduleFor = key => recurring()?.getMonthBillSchedule(key) || null;
  const todayKey = () => window.PenvoriaUpcomingBills?.localToday();

  function billStatus(bill) {
    if (bill.status === "paid") return "Paid";
    if (bill.status === "partial") {
      return bill.timing === "date-passed" ? "Partially paid · past due" : "Partially paid";
    }
    if (bill.status === "overdue") return "Overdue";
    if (bill.status === "due-today") return "Due today";
    return "Upcoming";
  }

  function selectedDayHTML(date, model) {
    const info = model.days.find(day => day.date === date);
    if (!info) return "";
    return `
      <h3>${safe(date)} · ${info.bills.length} bill(s)</h3>
      ${info.bills.length ? `
        <ul class="bc-detail-list">
          ${info.bills.map(bill => `
            <li>
              <div>
                <strong>${safe(bill.title)}</strong>
                <small>${safe(billStatus(bill))}</small>
              </div>
              <div class="bc-detail-values">
                <strong>${money(bill.amount)}</strong>
                <small>${money(bill.remaining)} remaining</small>
              </div>
            </li>`).join("")}
        </ul>
      ` : '<p class="bc-empty">No bills scheduled for this day.</p>'}
    `;
  }

  function calendarHTML(){
  const current = scheduleFor(month);
  const logic = helpers();
  if (!current || !logic) return "";
  const model = logic.buildCalendar(month, current.bills);
  if (!model.month) return "";

  const today = todayKey();
  if (!selectedDate?.startsWith(month + "-") ||
      !model.days.some(day => day.date === selectedDate)) {
    selectedDate = today?.startsWith(month + "-") ? today :
      model.days.find(day => day.bills.length)?.date || month + "-01";
  }
  const paid = current.bills.filter(b => b.status === "paid").length;
  const pending = current.bills.length - paid;
  const blank = Array.from({length: model.offset},() =>
    '<span class="bc-blank" aria-hidden="true"></span>').join("");
  const legend = [
    ["scheduled", "Scheduled"], ["paid", "Paid"],
    ["partial", "Partially paid"], ["overdue", "Overdue"],
  ].map(([state, label]) => `
    <span class="bc-legend-item"><i class="bc-legend-dot bc-legend-${state}" aria-hidden="true"></i>${label}</span>
  `).join("");
  return `
    <section class="bc-panel" id="billsCalendar" aria-label="Bills calendar">
      <div class="bc-heading">
        <div class="bc-title-area">
          <span class="bc-eyebrow">MONTHLY SCHEDULE</span>
          <h2>Bills calendar</h2>
          <p class="panel-sub">Choose a date to see its bills and payments.</p>
        </div>
        <div class="bc-summary">
          <span><strong>${current.count}</strong> bills</span>
          <span><strong>${pending}</strong> remaining</span>
          <span><strong>${paid}</strong> paid</span>
        </div>
      </div>
      <div class="bc-calendar-header">
        <h3>${safe(monthLabel(month))}</h3>
        <small>Change months using the selector above</small>
      </div>
      <div class="bc-weekdays" aria-hidden="true">
        ${DAYS.map(day => `<span>${day}</span>`).join("")}
      </div>
      <div class="bc-grid" role="group" aria-label="${safe(monthLabel(month))} due dates">
        ${blank}
        ${model.days.map(day => {
          const isToday = day.date === today, selected = day.date === selectedDate;
          const label = day.mark === "paid" ? "paid" :
            day.mark === "overdue" ? "overdue" :
            day.mark === "partial" ? "partially paid" : "scheduled";
          const summary = day.bills.length ?
            `${day.bills.length} bill${day.bills.length===1?"":"s"}, ${label}` : "no bills";
          return `
            <button type="button"
              class="bc-day ${isToday?"bc-today":""} ${selected?"bc-selected-day":""}"
              data-bc-date="${safe(day.date)}"
              data-bc-mark="${safe(day.mark)}"
              aria-pressed="${selected?"true":"false"}"
              aria-label="${safe(day.date)}: ${safe(summary)}">
              <span class="bc-number">${day.day}</span>
              ${day.bills.length ? `
                <span class="bc-day-detail">
                  <i class="bc-marker" aria-hidden="true"></i>
                  <span class="bc-day-count">${day.bills.length}</span>
                </span>
              ` : ""}
            </button>`;
        }).join("")}
      </div>
      <div class="bc-legend" aria-label="Calendar status legend">${legend}</div>
      <div class="bc-selected" id="bc-selected" aria-live="polite">
        ${selectedDayHTML(selectedDate,model)}
      </div>
      <p class="pr-note bc-footnote">
        The calendar doesn't record payments. Paid and partial statuses reflect
        actual linked Spending expenses.
      </p>
    </section>
  `;
}

  // Preserve all earlier rendering wrappers and recurring-editor behavior.
  const previousRender = render;
  render = function (...args) {
    const result = previousRender(...args);
    if (view === "recurring") {
      const calendar = calendarHTML();
      if (calendar) {
        root.querySelector(".pr-panel > .panel-head")?.insertAdjacentHTML("afterend", calendar);
      }
    } else if (view === "dashboard") {
      // Defensive cleanup if old and new PWA assets were temporarily mixed.
      root.querySelector(".bc-reminders")?.remove();
    }
    return result;
  };

  // Selecting a day changes only the calendar details—not an open template editor.
  root.addEventListener("click", event => {
    const button = event.target.closest("button[data-bc-date]");
    if (!button || view !== "recurring") return;
    const date = button.dataset.bcDate;
    if (!date?.startsWith(month + "-")) return;
    const schedule = scheduleFor(month);
    const model = schedule && helpers()?.buildCalendar(month, schedule.bills);
    if (!model?.days.some(day => day.date === date)) return;
    selectedDate = date;
    root.querySelectorAll("button[data-bc-date]").forEach(item => {
      const current = item.dataset.bcDate === selectedDate;
      item.classList.toggle("bc-selected-day", current);
      item.setAttribute("aria-pressed", current ? "true" : "false");
    });
    const details = root.querySelector("#bc-selected");
    if (details) details.innerHTML = selectedDayHTML(date, model);
  });
})();
``````

### `bills-calendar.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/bills-calendar.css)

``````css
/* Bills Calendar — compact accessible theme-matched layout */
.bc-panel{min-width:0;margin:18px 0 24px;padding:clamp(13px,2vw,21px);border:1px solid var(--border);border-radius:14px;background:var(--bg)}
.bc-heading{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px}
.bc-title-area{min-width:0}
.bc-eyebrow{color:var(--accent);font-weight:800;font-size:10px;letter-spacing:1.3px}
.bc-heading h2{font-size:18px;margin:5px 0}
.bc-heading .panel-sub{margin:0;line-height:1.5}
.bc-summary{display:flex;flex-wrap:wrap;gap:7px}
.bc-summary span{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--border);background:var(--panel);color:var(--muted);border-radius:999px;padding:6px 10px;font-size:12px}
.bc-summary strong{color:var(--text);font-variant-numeric:tabular-nums}
.bc-calendar-header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;align-items:baseline;margin:20px 0 11px}
.bc-calendar-header h3{font-size:15px;margin:0}
.bc-calendar-header small{font-size:11px;color:var(--muted)}
.bc-weekdays,.bc-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:clamp(3px,.75vw,8px)}
.bc-weekdays{margin-bottom:6px;text-align:center;color:var(--muted);font-size:11px;font-weight:700}
.bc-weekdays span{padding:7px 0}
.bc-blank{min-width:0}
.bc-day{appearance:none;min-width:0;min-height:64px;padding:8px 2px;border:1px solid var(--border);border-radius:10px;background:var(--panel);color:var(--text);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;text-align:center;transition:border-color .15s,background-color .15s}
.bc-day:hover{border-color:var(--accent)}
.bc-day:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.bc-day.bc-selected-day{border:2px solid var(--accent);background:var(--accent2)}
.bc-day.bc-today .bc-number{text-decoration:underline;text-underline-offset:4px;font-weight:800}
.bc-number{font-size:14px;font-variant-numeric:tabular-nums;font-weight:600;line-height:1}
.bc-day-detail{display:flex;align-items:center;gap:4px;font-size:10px;font-weight:700}
.bc-marker,.bc-legend-dot{display:inline-block;width:8px;height:8px;flex:none;border-radius:50%;background:var(--muted)}
.bc-day[data-bc-mark="paid"] .bc-marker,.bc-legend-paid{background:var(--accent)}
.bc-day[data-bc-mark="partial"] .bc-marker,.bc-legend-partial{background:#ca9439}
.bc-day[data-bc-mark="overdue"] .bc-marker,.bc-legend-overdue{background:var(--danger)}
.bc-day[data-bc-mark="scheduled"] .bc-marker,.bc-legend-scheduled{background:var(--muted)}
.bc-legend{display:flex;flex-wrap:wrap;gap:8px 14px;margin:14px 0 0}
.bc-legend-item{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}
.bc-selected{background:var(--panel);border:1px solid var(--border);border-radius:11px;padding:15px;margin-top:16px}
.bc-selected h3{font-size:15px;margin:0 0 12px}
.bc-detail-list{list-style:none;display:grid;gap:10px;padding:0;margin:0}
.bc-detail-list li{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--border)}
.bc-detail-list li:last-child{padding-bottom:0;border-bottom:0}
.bc-detail-list li>div{min-width:0}
.bc-detail-list strong{display:block;font-size:13px;overflow-wrap:anywhere}
.bc-detail-list small{display:block;font-size:12px;color:var(--muted);margin-top:4px}
.bc-detail-values{text-align:right;flex-shrink:0}
.bc-empty{font-size:13px;color:var(--muted);margin:10px 0}
.bc-footnote{margin:12px 0 0;line-height:1.5}
/* Only ONE reminder summary lives in Upcoming Bills on Overview. */
.ub-attention{display:inline-flex;align-items:center;max-width:100%;margin:9px 0 0;border:1px solid var(--border);background:var(--bg);color:var(--text);border-radius:999px;padding:6px 10px;font-size:12px;font-weight:700}
.ub-alert-note{color:var(--danger)!important;font-weight:700}
.ub-next-month{border-top:1px solid var(--border);margin-top:14px;padding-top:14px}
.ub-next-month h3{margin:0 0 10px;font-size:14px}
.ub-next-month .ub-list{margin-top:0}
@media(max-width:700px){
 .bc-panel{padding:12px;margin:14px 0 18px}
 .bc-summary{width:100%}
 .bc-summary span{font-size:11px;padding:5px 9px}
 .bc-calendar-header{margin-top:15px}
 .bc-calendar-header small{font-size:10px}
 .bc-weekdays,.bc-grid{gap:3px}
 .bc-weekdays span{padding:5px 0}
 .bc-day{min-height:48px;border-radius:7px;padding:6px 1px;gap:5px}
 .bc-number{font-size:12px}
 .bc-day-detail{gap:2px;font-size:9px}
 .bc-marker,.bc-legend-dot{width:6px;height:6px}
 .bc-selected{padding:12px}
 .bc-detail-list li{gap:8px}
 .bc-detail-values{max-width:48%}
 .bc-legend{gap:9px}
 .ub-attention{border-radius:10px}
}
``````

### `bills-calendar.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/bills-calendar.js)

``````javascript
"use strict";
/*
  Penvoria v1.5 calendar/reminder calculations.
  This module is read-only. All paid/partial statuses come from the
  existing linked Spending expenses via PenvoriaUpcomingBills.getSchedule.
*/
(() => {
  const validMonth = key => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(key));
  const validDate = key => /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(key));

  function shiftMonth(key, delta) {
    if (!validMonth(key) || !Number.isInteger(delta)) return null;
    const date = new Date(Date.UTC(Number(key.slice(0, 4)), Number(key.slice(5, 7)) - 1 + delta, 1));
    return String(date.getUTCFullYear()).padStart(4, "0") + "-" +
      String(date.getUTCMonth() + 1).padStart(2, "0");
  }

  function daysBetween(date, today) {
    if (!validDate(date) || !validDate(today)) return null;
    const toUtc = value => Date.UTC(
      Number(value.slice(0, 4)), Number(value.slice(5, 7)) - 1, Number(value.slice(8, 10))
    );
    const ms = toUtc(date) - toUtc(today);
    const result = Math.round(ms / 86400000);
    if (new Date(toUtc(date)).toISOString().slice(0, 10) !== date ||
        new Date(toUtc(today)).toISOString().slice(0, 10) !== today) return null;
    return result;
  }

  function buildCalendar(monthKey, bills = []) {
    if (!validMonth(monthKey)) return { month: null, offset: 0, days: [] };
    const year = Number(monthKey.slice(0, 4));
    const month = Number(monthKey.slice(5, 7));
    const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
    const schedule = Array.isArray(bills) ? bills : [];
    const days = Array.from({ length }, (_, index) => {
      const day = index + 1;
      const date = monthKey + "-" + String(day).padStart(2, "0");
      const dayBills = schedule.filter(bill => bill && bill.dueDate === date);
      const allPaid = dayBills.length > 0 && dayBills.every(bill => bill.status === "paid");
      const hasOverdue = dayBills.some(bill => bill.status === "overdue" ||
        (bill.status === "partial" && bill.timing === "date-passed"));
      const hasPartial = dayBills.some(bill => bill.status === "partial");
      const mark = allPaid ? "paid" : hasOverdue ? "overdue" :
        hasPartial ? "partial" : dayBills.length ? "scheduled" : "none";
      return { day, date, bills: dayBills, mark };
    });
    return { month: monthKey, offset, days };
  }

  function getReminders(bills, today, daysAhead = 7) {
    if (!validDate(today) || !Number.isInteger(daysAhead) ||
        daysAhead < 0 || daysAhead > 31) return [];
    return (Array.isArray(bills) ? bills : [])
      .flatMap(bill => {
        if (!bill || bill.status === "paid" ||
            !Number.isFinite(Number(bill.remaining)) || Number(bill.remaining) <= 0) return [];
        const diff = daysBetween(bill.dueDate, today);
        if (diff === null || diff > daysAhead) return [];
        return [{ ...bill, daysUntil: diff, reminder: diff < 0 ? "overdue" :
          diff === 0 ? "today" : "soon" }];
      })
      .sort((a, b) => a.daysUntil - b.daysUntil ||
        String(a.title || "").localeCompare(String(b.title || "")));
  }

  function overviewReminders(currentBills, nextMonthBills, today, limit = 3) {
  const current = Array.isArray(currentBills) ? currentBills : [];
  const next = Array.isArray(nextMonthBills) ? nextMonthBills : [];
  const alerts = getReminders([...current, ...next], today, 7);
  const alertKeys = new Set(alerts.map(x => x.id + "|" + x.dueDate));
  const priority = bill => {
    if (bill.status === "paid") return 4;
    if (!alertKeys.has(bill.id + "|" + bill.dueDate)) return 3;
    const days = daysBetween(bill.dueDate, today);
    return days < 0 ? 0 : days === 0 ? 1 : 2;
  };
  const ordered = [...current].sort((a,b) => {
    const level = priority(a) - priority(b);
    return level || String(a.dueDate).localeCompare(String(b.dueDate)) ||
      String(a.title || "").localeCompare(String(b.title || ""));
  });
  const dateMonth = today.slice(0,7);
  return {
    alerts,
    current: ordered.slice(0,limit),
    remainingCurrent: Math.max(0,current.length-limit),
    nextMonth: alerts.filter(x => x.dueDate.slice(0,7) !== dateMonth),
  };
}

  const api = { shiftMonth, daysBetween, buildCalendar, getReminders, overviewReminders };
  if (typeof window !== "undefined") window.PenvoriaBillsCalendar = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
``````

### `budget-month-picker.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/budget-month-picker.css)

``````css
/* Shared budget month picker — Overview, Planning, Spending, History, Recurring. */
.month-label { position: relative; }
.month-label .bm-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 9px;
  width: auto;
  min-width: 170px;
  min-height: 43px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text);
  background: var(--panel);
  white-space: nowrap;
  font-size: 13px;
  font-weight: 700;
}
.bm-trigger .bm-selected { flex: 1; text-align: left; }
.bm-trigger .bm-icon { flex: none; color: var(--accent); }
.bm-trigger .bm-chevron { flex: none; color: var(--muted); }
.month-label .bm-trigger[aria-expanded="true"] {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent2);
}
.bm-trigger[aria-expanded="true"] .bm-chevron { transform: rotate(180deg); }
.month-label:has(.bm-trigger[aria-expanded="true"]) { z-index: 30; }

.month-label .bm-panel {
  display: block;
  position: absolute;
  top: calc(100% + 9px);
  right: 0;
  z-index: 31;
  width: min(328px, calc(100vw - 30px));
  max-height: min(390px, calc(100dvh - 115px));
  overflow-x: hidden;
  overflow-y: auto;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 15px;
  background: var(--panel);
  color: var(--text);
  box-shadow: 0 16px 40px #0b273026;
}
.month-label .bm-panel[hidden] { display: none !important; }
.bm-header, .bm-year-row, .bm-footer { display: flex; align-items: center; }
.bm-header { justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.bm-heading { color: var(--text); font-size: 14px; font-weight: 800; }
.bm-heading-tag {
  border-radius: 7px;
  padding: 4px 7px;
  color: var(--accent);
  background: var(--accent2);
  font-size: 10px;
  font-weight: 700;
}
.bm-year-row {
  justify-content: space-between;
  gap: 12px;
  padding: 8px 9px;
  border-radius: 10px;
  background: var(--bg);
}
.bm-year { font-size: 16px; color: var(--text); font-weight: 800; font-variant-numeric: tabular-nums; }
.month-label .bm-year-nav {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  background: var(--panel);
  color: var(--accent);
  border: 1px solid var(--border);
  border-radius: 9px;
  font-size: 26px;
  line-height: 1;
}
.month-label .bm-year-nav:disabled { opacity: .35; cursor: default; }
.bm-month-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
  margin: 13px 0;
}
.month-label .bm-month {
  min-width: 0;
  min-height: 44px;
  padding: 9px 4px;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 9px;
  font-size: 13px;
  font-weight: 650;
  touch-action: manipulation;
}
.month-label .bm-month:hover { border-color: var(--accent); color: var(--accent); }
.month-label .bm-month.is-current:not(.is-selected) { border-color: var(--accent); }
.month-label .bm-month.is-selected,
.month-label .bm-month.is-selected:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
html.dark .month-label .bm-month.is-selected,
body.dark .month-label .bm-month.is-selected { color: #102b28; }
.bm-footer { justify-content: space-between; gap: 10px; padding-top: 12px; border-top: 1px solid var(--border); }
.bm-footer > span { color: var(--muted); font-size: 11px; }
.month-label .bm-current-shortcut {
  padding: 8px 10px;
  border: none;
  border-radius: 9px;
  background: var(--accent2);
  color: var(--accent);
  font-size: 12px;
  font-weight: 750;
}

@media (max-width: 700px) {
  .heading-actions { min-width: 0; }
  .month-label { min-width: 0; flex: 0 0 auto; }
  .month-label .bm-month-label-text { display: none; }
  .month-label .bm-trigger { min-width: 145px; min-height: 44px; padding: 9px 10px; font-size: 13px; }
  .month-label .bm-panel { left: 0; right: auto; padding: 12px; }
  .month-label .bm-month { min-height: 46px; font-size: 14px; }
}
``````

### `budget-month-picker.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/budget-month-picker.js)

``````javascript
"use strict";

/*
  Penvoria budget month selector.
  The native <input type="month"> remains the source of truth.
  Selecting a tile dispatches its existing "change" event, so
  all views, calculations, and cloud logic stay unchanged.
*/
(() => {
  const input = document.getElementById("monthPicker");
  const container = input?.closest(".month-label");
  if (!input || !container || input.dataset.penvoriaMonthPicker) return;

  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const keyPattern = /^([0-9]{4})-(0[1-9]|1[0-2])$/;
  const isValidMonth = (key) => {
    const match = keyPattern.exec(String(key));
    return Boolean(match && Number(match[1]) >= 1);
  };
  const thisMonth = () => {
    const now = new Date();
    return String(now.getFullYear()).padStart(4, "0") + "-" +
      String(now.getMonth() + 1).padStart(2, "0");
  };
  const keyFor = (year, index) =>
    String(year).padStart(4, "0") + "-" + String(index + 1).padStart(2, "0");

  let displayedYear = Number((isValidMonth(input.value) ? input.value : thisMonth()).slice(0, 4));
  let currentKey = "";
  input.dataset.penvoriaMonthPicker = "true";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.id = "budgetMonthTrigger";
  trigger.className = "bm-trigger";
  trigger.setAttribute("aria-haspopup", "true");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "budgetMonthPanel");
  trigger.innerHTML =
    '<svg class="bm-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="5" width="18" height="16" rx="2"/>' +
    '<path d="M7 3v4M17 3v4M3 10h18"/></svg>' +
    '<span class="bm-selected"></span>' +
    '<svg class="bm-chevron" width="15" height="15" viewBox="0 0 24 24" ' +
    'fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<path d="m6 9 6 6 6-6"/></svg>';

  const panel = document.createElement("div");
  panel.id = "budgetMonthPanel";
  panel.className = "bm-panel";
  panel.hidden = true;
  panel.setAttribute("role", "group");
  panel.setAttribute("aria-label", "Choose a budget month");

  input.insertAdjacentElement("afterend", trigger);
  trigger.insertAdjacentElement("afterend", panel);
  // Progressive enhancement: if the script didn't run, the native input
  // would still be visible and functional.
  input.type = "hidden";
  input.hidden = true;

  function closePanel(restoreFocus = false) {
    if (panel.hidden) return;
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function sync(key) {
    if (!isValidMonth(key)) return;
    const changed = key !== currentKey;
    currentKey = key;
    input.value = key;
    const year = Number(key.slice(0, 4));
    const monthIndex = Number(key.slice(5, 7)) - 1;
    const label = MONTHS[monthIndex] + " " + year;
    trigger.querySelector(".bm-selected").textContent = label;
    trigger.setAttribute("aria-label", "Budget month: " + label + ". Choose another month");
    if (changed) {
      displayedYear = year;
      closePanel(false);
    }
  }

  function renderPanel() {
    const selectedKey = isValidMonth(input.value) ? input.value : thisMonth();
    const today = thisMonth();
    const buttons = MONTHS.map((name, index) => {
      const key = keyFor(displayedYear, index);
      const active = key === selectedKey;
      const current = key === today;
      return '<button type="button" class="bm-month' +
        (active ? " is-selected" : "") +
        (current ? " is-current" : "") +
        '" data-budget-month="' + key + '"' +
        ' aria-label="' + name + " " + displayedYear + '"' +
        ' aria-pressed="' + active + '"' +
        (current ? ' aria-current="date"' : "") +
        '>' + name.slice(0, 3) + '</button>';
    }).join("");

    panel.innerHTML =
      '<div class="bm-header">' +
      '<span class="bm-heading">Choose month</span>' +
      '<span class="bm-heading-tag">Budget view</span></div>' +
      '<div class="bm-year-row">' +
      '<button type="button" class="bm-year-nav" data-bm-nav="-1"' +
      (displayedYear <= 1 ? " disabled" : "") +
      ' aria-label="Previous year">‹</button>' +
      '<strong class="bm-year" aria-live="polite">' + displayedYear + '</strong>' +
      '<button type="button" class="bm-year-nav" data-bm-nav="1"' +
      (displayedYear >= 9999 ? " disabled" : "") +
      ' aria-label="Next year">›</button></div>' +
      '<div class="bm-month-grid" role="group" aria-label="Months in ' +
      displayedYear + '">' + buttons + '</div>' +
      '<div class="bm-footer">' +
      '<button type="button" class="bm-current-shortcut" data-bm-current>' +
      'Current month</button>' +
      '<span>Switch budget view</span></div>';
  }

  function openPanel() {
    const selectedKey = isValidMonth(input.value) ? input.value : thisMonth();
    displayedYear = Number(selectedKey.slice(0, 4));
    renderPanel();
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
  }

  function chooseMonth(key) {
    if (!isValidMonth(key)) return;
    closePanel(false);
    const changed = input.value !== key;
    input.value = key;
    sync(key);
    if (changed) {
      // Existing app.js handler selects the month and calls render().
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
    trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener("click", () => {
    if (panel.hidden) openPanel();
    else closePanel(true);
  });

  panel.addEventListener("click", (event) => {
    const tile = event.target.closest("button[data-budget-month]");
    if (tile && panel.contains(tile)) {
      chooseMonth(tile.dataset.budgetMonth);
      return;
    }

    const yearNav = event.target.closest("button[data-bm-nav]");
    if (yearNav && panel.contains(yearNav)) {
      const nextYear = displayedYear + Number(yearNav.dataset.bmNav);
      if (nextYear < 1 || nextYear > 9999) return;
      const direction = yearNav.dataset.bmNav;
      displayedYear = nextYear;
      renderPanel();
      panel.querySelector('button[data-bm-nav="' + direction + '"]')?.focus();
      return;
    }

    if (event.target.closest("button[data-bm-current]")) {
      chooseMonth(thisMonth());
    }
  });

  // Arrow keys move through months. Enter/Space are handled by the buttons.
  panel.addEventListener("keydown", (event) => {
    const tile = event.target.closest("button[data-budget-month]");
    if (!tile) return;
    const index = Number(tile.dataset.budgetMonth.slice(5, 7)) - 1;
    const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
    let next = index;
    if (Object.hasOwn(steps, event.key)) next += steps[event.key];
    else if (event.key === "Home") next = Math.floor(index / 3) * 3;
    else if (event.key === "End") next = Math.floor(index / 3) * 3 + 2;
    else return;

    event.preventDefault();
    next = Math.max(0, Math.min(11, next));
    panel.querySelector('button[data-budget-month="' +
      keyFor(displayedYear, next) + '"]')?.focus();
  });

  document.addEventListener("pointerdown", (event) => {
    if (!panel.hidden && !container.contains(event.target)) closePanel(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      event.stopImmediatePropagation();
      closePanel(true);
    }
  }, true);

  // Keep the visible label in sync when the month changes through
  // History or the existing native month field logic.
  input.addEventListener("change", () => sync(input.value));
  sync(isValidMonth(input.value) ? input.value : thisMonth());

  window.PenvoriaBudgetMonthPicker = { sync };
})();
``````

### `cloud-refresh.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/cloud-refresh.js)

``````javascript
"use strict";

/* Penvoria: pull changes made on another device. */

(() => {
  const cloud = window.penvoriaCloud;
  const status = document.getElementById("cloudStatus");

  if (!cloud || !status) return;

  const button = document.createElement("button");
  button.type = "button";
  button.id = "cloudRefreshBtn";
  button.className = "mini-btn";
  button.textContent = "Refresh";
  button.setAttribute("aria-label", "Refresh monthly budgets from cloud");

  status.insertAdjacentElement("afterend", button);

  let reading = false;
  let labelTimer = null;
  let lastCheck = 0;

  const sameVersions = (a, b) => {
    const keys = Object.keys(a);

    return (
      keys.length === Object.keys(b).length &&
      keys.every((key) => a[key] === b[key])
    );
  };

  function blockReason() {
    if (!navigator.onLine) return "You're offline.";

    if (!cloud.ready || !cloud.user) {
      return "Your account is not ready.";
    }

    if (cloud.recoveryError) {
      return "Resolve the local recovery error first.";
    }

    if (
      cloud.syncing ||
      Object.keys(cloud.drafts).length ||
      cloud.conflicts.size
    ) {
      return "Save or resolve pending changes " + "on this device first.";
    }

    const overlay = document.getElementById("overlay");

    if (overlay && !overlay.classList.contains("hidden")) {
      return "Close the entry form before refreshing.";
    }

    if (document.querySelector("dialog[open], #pr-form, #pg-form")) {
      return "Close the open form or dialog before refreshing.";
    }

    if (document.activeElement?.matches("input, select, textarea")) {
      return "Finish editing the current field before refreshing.";
    }

    return null;
  }

  function showButtonLabel(message) {
    clearTimeout(labelTimer);
    button.textContent = message;

    labelTimer = setTimeout(() => {
      if (!reading) button.textContent = "Refresh";
    }, 2500);
  }

  async function pullMonths(manual = false) {
    if (reading || document.hidden) return;

    const blocked = blockReason();

    if (blocked) {
      if (manual) alert(blocked);
      return;
    }

    const account = cloud.user;
    const accountId = account.id;
    const originalVersions = { ...cloud.versions };

    reading = true;
    lastCheck = Date.now();

    button.disabled = true;
    button.textContent = "Checking...";

    try {
      const { data: rows, error } = await cloud.client
        .from("monthly_budgets")
        .select("month,data,revision")
        .eq("user_id", accountId)
        .order("month", { ascending: true });

      if (error) throw error;

      // Never overwrite a newer local change.
      if (
        cloud.user !== account ||
        blockReason() ||
        !sameVersions(originalVersions, cloud.versions)
      ) {
        showButtonLabel("Try again");
        return;
      }

      const remoteMonths = {};
      const remoteVersions = {};

      for (const row of rows || []) {
        const key = String(row.month).slice(0, 7);

        if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(key)) {
          continue;
        }

        remoteMonths[key] = {
          income: Array.isArray(row.data?.income) ? row.data.income : [],
          needs: Array.isArray(row.data?.needs) ? row.data.needs : [],
          expenses: Array.isArray(row.data?.expenses) ? row.data.expenses : [],
          savings: Array.isArray(row.data?.savings) ? row.data.savings : [],
          goals: Array.isArray(row.data?.goals) ? row.data.goals : [],
        };

        remoteVersions[key] = row.revision;
      }

      if (!sameVersions(cloud.versions, remoteVersions)) {
        const selectedWasDeleted =
          Object.hasOwn(originalVersions, month) &&
          !Object.hasOwn(remoteVersions, month);

        // Update the local view from Supabase.
        cloud.versions = remoteVersions;
        state.months = remoteMonths;

        // If the selected month was deleted elsewhere,
        // move to another available month.
        if (selectedWasDeleted) {
          month = Object.keys(remoteVersions).sort().at(-1) || todayMonth();
        }

        const scrollArea = document.querySelector(".main");

        const previousScroll = scrollArea?.scrollTop ?? 0;

        render();

        if (scrollArea) {
          scrollArea.scrollTop = previousScroll;
        }

        showButtonLabel("Updated");
      } else if (manual) {
        showButtonLabel("Up to date");
      }
    } catch (error) {
      console.warn("Could not refresh Penvoria budgets:", error);

      if (manual) {
        alert("Could not refresh budgets: " + error.message);
      }

      showButtonLabel("Retry");
    } finally {
      reading = false;
      button.disabled = false;

      if (button.textContent === "Checking...") {
        button.textContent = "Refresh";
      }
    }
  }

  // Manual refresh button.
  button.addEventListener("click", () => {
    void pullMonths(true);
  });

  // Automatically check when returning to the app.
  function refreshOnReturn() {
    if (!document.hidden) {
      void pullMonths(false);
    }
  }

  document.addEventListener("visibilitychange", refreshOnReturn);

  window.addEventListener("focus", refreshOnReturn);
  window.addEventListener("online", refreshOnReturn);

  // Check for changes every 30 seconds while open.
  setInterval(() => {
    if (!document.hidden && Date.now() - lastCheck > 30000) {
      void pullMonths(false);
    }
  }, 30000);
})();
``````

### `cloud.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/cloud.js)

``````javascript
"use strict";

/* ==========================================
   PENVORIA - SUPABASE CLOUD INTEGRATION
   Reliable synchronization and recovery
   ========================================== */

const config = window.PENVORIA_CONFIG;

const cloud = {
  client: null,
  user: null,
  ready: false,
  pending: Promise.resolve(),
  syncing: false,
  failed: false,
  recoveryError: false,
  versions: {},
  drafts: {},
  conflicts: new Set(),
  retryTimer: null,
  retryCount: 0,
};

window.penvoriaCloud = cloud;

let authMode = "login";
let loadingAccount = false;
let authEpoch = 0;

/* ==========================================
   ONE ACTIVE EDITING TAB PER ACCOUNT
   ========================================== */

let editLockUser = null;
let editLockRelease = null;

function releaseAccountEditLock() {
  const release = editLockRelease;

  editLockRelease = null;
  editLockUser = null;

  if (release) release();
}

async function acquireAccountEditLock(userId) {
  if (editLockUser === userId && editLockRelease) {
    return true;
  }

  if (!navigator.locks?.request) {
    throw new Error(
      "Single-tab protection requires HTTPS " +
        "or localhost and Web Locks support.",
    );
  }

  let resolveAcquired;
  let reported = false;

  const acquired = new Promise((resolve) => {
    resolveAcquired = (success) => {
      if (!reported) {
        reported = true;
        resolve(success);
      }
    };
  });

  // Hold the lock until logout or tab closure.
  // Do not await its entire lifetime.
  const lifetime = navigator.locks.request(
    "penvoria-editor:" + userId,
    { ifAvailable: true },

    async (lock) => {
      if (!lock) {
        resolveAcquired(false);
        return;
      }

      await new Promise((release) => {
        editLockUser = userId;
        editLockRelease = release;
        resolveAcquired(true);
      });
    },
  );

  void lifetime.catch((error) => {
    console.error("Penvoria editing lock failed:", error);

    resolveAcquired(false);

    if (editLockUser === userId) {
      // Fail closed if the lock is lost.
      editLockUser = null;
      editLockRelease = null;
      cloud.ready = false;

      document.body.classList.remove("authenticated");

      document.body.classList.add("auth-locked");

      authScreen.hidden = false;
      authForm.hidden = true;
      hideStartupScreen();

      setAuthMessage(
        "Editing lock lost. Preserve this tab " +
          "and export a backup before restarting.",
        true,
      );
    }
  });

  return acquired;
}

const authScreen = document.querySelector("#authScreen");
const startupScreen = document.querySelector("#startupScreen");
const authForm = document.querySelector("#authForm");
const authMessage = document.querySelector("#authMessage");
const authSubmit = document.querySelector("#authSubmit");
const cloudStatus = document.querySelector("#cloudStatus");

/* ==========================================
   1. STATUS & SCREEN MANAGEMENT
   ========================================== */

function setCloudStatus(message, error = false) {
  cloudStatus.textContent = message;
  cloudStatus.classList.toggle("sync-error", error);
}

function setAuthMessage(message, error = false) {
  authMessage.textContent = message;
  authMessage.classList.toggle("auth-error", error);
}

function hideStartupScreen() {
  if (startupScreen) {
    startupScreen.hidden = true;
  }
}

function clearRetryTimer() {
  if (cloud.retryTimer !== null) {
    clearTimeout(cloud.retryTimer);
    cloud.retryTimer = null;
  }
}

function clearCloudMemory() {
  clearRetryTimer();

  cloud.ready = false;
  cloud.user = null;
  cloud.failed = false;
  cloud.recoveryError = false;

  cloud.versions = {};
  cloud.drafts = {};
  cloud.conflicts = new Set();
  cloud.retryCount = 0;
}

function showLogin() {
  window.PenvoriaRecurring?.reset();
  authEpoch += 1;
  releaseAccountEditLock();
  clearCloudMemory();

  // Do not expose another account's budgets.
  state = { months: {} };

  document.body.classList.remove("authenticated", "auth-pending");

  document.body.classList.add("auth-locked");

  authScreen.hidden = false;

  // Clear the password whenever the login screen appears.
  const passwordInput = document.getElementById("authPassword");

  if (passwordInput) {
    passwordInput.value = "";
  }

  authForm.hidden = false;

  setAuthMessage("");
  hideStartupScreen();
}

function showDashboard() {
  authScreen.hidden = true;

  document.body.classList.remove("auth-pending", "auth-locked");

  document.body.classList.add("authenticated");

  hideStartupScreen();
}

/* ==========================================
   2. MONTHLY DATA HELPERS
   ========================================== */

function normalizeMonth(value) {
  return {
    income: Array.isArray(value?.income) ? value.income : [],

    needs: Array.isArray(value?.needs) ? value.needs : [],

    expenses: Array.isArray(value?.expenses) ? value.expenses : [],

    savings: Array.isArray(value?.savings) ? value.savings : [],
    goals: Array.isArray(value?.goals) ? value.goals : [],
  };
}

function validMonth(key) {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(key);
}

/* ==========================================
   3. LOCAL RECOVERY FOR UNSAVED CHANGES
   ========================================== */

// Each user has a separate pending-save area.
// Only unsynced changes are stored here.
//
// WARNING:
// Pending financial data is stored in readable
// browser storage until successfully synced.

function draftStorageKey(userId) {
  return `penvoria-unsynced-v2:${userId}`;
}

function storeDrafts() {
  if (!cloud.user) return false;

  // Do not overwrite an unreadable recovery record.
  if (cloud.recoveryError) return false;

  try {
    const key = draftStorageKey(cloud.user.id);

    if (Object.keys(cloud.drafts).length) {
      localStorage.setItem(key, JSON.stringify(cloud.drafts));
    } else {
      // Remove temporary records after syncing.
      localStorage.removeItem(key);
    }

    return true;
  } catch (error) {
    console.error("Could not save local recovery draft:", error);

    setCloudStatus("Local backup failed — export a backup now", true);

    return false;
  }
}

function restoreDrafts(userId, serverMonths) {
  cloud.recoveryError = false;
  cloud.drafts = {};
  cloud.conflicts.clear();

  try {
    const stored = JSON.parse(
      localStorage.getItem(draftStorageKey(userId)) || "{}",
    );

    if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
      return;
    }

    for (const [key, draft] of Object.entries(stored)) {
      if (!validMonth(key) || !draft || !draft.data) {
        continue;
      }

      const baseRevision = draft.baseRevision || null;

      cloud.drafts[key] = {
        data: normalizeMonth(draft.data),
        baseRevision,
        token: draft.token || crypto.randomUUID(),
      };

      // Recover locally unsaved edits.
      serverMonths[key] = cloud.drafts[key].data;

      // Detect changes made by another device.
      if ((cloud.versions[key] || null) !== baseRevision) {
        cloud.conflicts.add(key);
      }
    }
  } catch (error) {
    console.error("Could not restore pending changes:", error);

    cloud.recoveryError = true;
    setCloudStatus("Local recovery error ? do not clear browser data", true);
  }
}

/* ==========================================
   4. SYNCHRONIZATION STATUS
   ========================================== */

function updateSyncStatus() {
  const count = Object.keys(cloud.drafts).length;

  if (cloud.recoveryError) {
    setCloudStatus("Local recovery error ? do not clear browser data", true);
    return;
  }

  if (cloud.conflicts.size) {
    setCloudStatus(
      `Sync conflict (${cloud.conflicts.size} month(s)) — export backup`,
      true,
    );
  } else if (count === 0) {
    cloud.failed = false;
    setCloudStatus("All changes saved");
  } else if (!navigator.onLine) {
    setCloudStatus(`${count} unsynced month(s) — offline`, true);
  } else if (cloud.syncing) {
    setCloudStatus(`Saving ${count} month(s)...`);
  } else {
    setCloudStatus(`${count} month(s) waiting to sync`, cloud.failed);
  }
}

/* ==========================================
   5. SAFE SUPABASE WRITES
   ========================================== */

// The database creates a new revision whenever
// a monthly budget is updated.
//
// Only update when the existing revision matches
// the version previously loaded by this device.

async function writeMonth(monthKey, draft, userId) {
  const update = {
    data: draft.data,
  };

  // This month does not exist in the cloud yet.
  if (draft.baseRevision === null) {
    const { data: row, error } = await cloud.client
      .from("monthly_budgets")
      .insert({
        user_id: userId,
        month: `${monthKey}-01`,
        ...update,
      })
      .select("revision")
      .single();

    // Another device created this month first.
    if (error?.code === "23505") {
      return { conflict: true };
    }

    if (error) throw error;

    return {
      revision: row.revision,
    };
  }

  // Existing month: save only if it is unchanged.
  const { data: row, error } = await cloud.client
    .from("monthly_budgets")
    .update(update)
    .eq("user_id", userId)
    .eq("month", `${monthKey}-01`)
    .eq("revision", draft.baseRevision)
    .select("revision")
    .maybeSingle();

  if (error) throw error;

  // No matching revision means the record changed
  // since we last loaded it.
  if (!row) {
    return { conflict: true };
  }

  return {
    revision: row.revision,
  };
}

/* ==========================================
   6. AUTOMATIC RETRY
   ========================================== */

function scheduleRetry() {
  if (cloud.retryTimer !== null || !cloud.ready) {
    return;
  }

  // Exponential retry delay, capped at 30 seconds.
  const seconds = Math.min(30, 2 ** Math.min(++cloud.retryCount, 5));

  cloud.retryTimer = setTimeout(() => {
    cloud.retryTimer = null;

    void flushCloudQueue();
  }, seconds * 1000);
}

/* ==========================================
   7. CLOUD SAVE QUEUE
   ========================================== */

function flushCloudQueue() {
  if (cloud.recoveryError) {
    updateSyncStatus();
    return cloud.pending;
  }

  if (!cloud.ready || !cloud.user || cloud.syncing) {
    return cloud.pending;
  }

  if (!navigator.onLine) {
    updateSyncStatus();
    return cloud.pending;
  }

  cloud.syncing = true;

  const userId = cloud.user.id;

  clearRetryTimer();
  updateSyncStatus();

  cloud.pending = (async () => {
    try {
      while (cloud.ready && cloud.user?.id === userId) {
        const next = Object.entries(cloud.drafts).find(([key]) => {
          return !cloud.conflicts.has(key);
        });

        if (!next) break;

        const [key, draft] = next;

        try {
          const result = await writeMonth(key, draft, userId);

          if (cloud.user?.id !== userId) {
            break;
          }

          if (result.conflict) {
            cloud.conflicts.add(key);
            cloud.failed = true;

            console.warn(`Penvoria sync conflict for ${key}`);

            // Preserve the local changes.
            // Never overwrite the newer cloud version.
            continue;
          }

          cloud.versions[key] = result.revision;

          const latest = cloud.drafts[key];

          if (latest?.token === draft.token) {
            // This edit has finished syncing.
            delete cloud.drafts[key];
          } else if (latest) {
            // A newer local edit happened during
            // the previous network request.
            latest.baseRevision = result.revision;
          }

          storeDrafts();

          cloud.retryCount = 0;
        } catch (error) {
          cloud.failed = true;

          console.error("Penvoria sync failed:", error);

          // Keep the unsynced snapshot for retry.
          scheduleRetry();

          break;
        }
      }
    } finally {
      cloud.syncing = false;
      updateSyncStatus();

      if (
        cloud.ready &&
        cloud.user?.id !== userId &&
        navigator.onLine &&
        Object.keys(cloud.drafts).some((key) => !cloud.conflicts.has(key))
      ) {
        void flushCloudQueue();
      }
    }
  })();

  return cloud.pending;
}

// Called by the existing save() in app.js.

cloud.queueSave = function (monthKey, record) {
  if (!cloud.ready || !cloud.user || !validMonth(monthKey)) {
    return;
  }

  const existing = cloud.drafts[monthKey];

  cloud.drafts[monthKey] = {
    data: JSON.parse(JSON.stringify(normalizeMonth(record))),

    // Preserve the original revision while
    // changes are still pending.
    baseRevision: existing
      ? existing.baseRevision
      : cloud.versions[monthKey] || null,

    token: crypto.randomUUID(),
  };

  // Preserve a copy before starting the request.
  const protectedLocally = storeDrafts();

  if (!protectedLocally) {
    alert(
      "This device could not preserve the pending change. " +
        "Export a backup before closing Penvoria.",
    );
  }

  updateSyncStatus();

  void flushCloudQueue();
};

/* ==========================================
   8. LOAD USER'S CLOUD BUDGETS
   ========================================== */

async function loadAccount() {
  if (loadingAccount) return;

  const thisLoadEpoch = authEpoch;
  loadingAccount = true;
  cloud.ready = false;

  try {
    setCloudStatus("Loading cloud budgets...");

    const { data: userData, error: userError } =
      await cloud.client.auth.getUser();

    if (userError) throw userError;
    if (thisLoadEpoch !== authEpoch) return;

    if (!userData.user) {
      showLogin();
      return;
    }

    const account = userData.user;

    // Protect shared pending financial records.
    const hasEditLock = await acquireAccountEditLock(account.id);

    if (thisLoadEpoch !== authEpoch) {
      if (hasEditLock) releaseAccountEditLock();
      return;
    }

    if (!hasEditLock) {
      cloud.ready = false;
      cloud.user = null;
      state = { months: {} };

      document.body.classList.remove("authenticated", "auth-pending");

      document.body.classList.add("auth-locked");

      authScreen.hidden = false;
      authForm.hidden = true;

      document.querySelector("#authHeading").textContent =
        "Penvoria is open in another tab";

      document.querySelector("#authSubtitle").textContent =
        "Close the other Penvoria tab or window, then reload this one.";

      setAuthMessage("Only one tab can edit this account at a time.", true);

      setCloudStatus("Another tab is editing ? this tab is locked", true);

      hideStartupScreen();
      return;
    }

    cloud.user = account;

    const { data: rows, error } = await cloud.client
      .from("monthly_budgets")
      .select("month,data,revision")
      .eq("user_id", account.id)
      .order("month", { ascending: true });

    if (error) throw error;
    if (thisLoadEpoch !== authEpoch) return;

    const months = {};

    cloud.versions = {};

    for (const row of rows || []) {
      const key = row.month.slice(0, 7);

      if (!validMonth(key)) continue;

      months[key] = normalizeMonth(row.data);

      cloud.versions[key] = row.revision;
    }

    // Recover changes saved locally during
    // a previous interrupted session.
    restoreDrafts(account.id, months);

    state = {
      months,
    };

    showDashboard();

    // render() only updates the interface.
    render();

    cloud.ready = true;
    cloud.failed = false;

    updateSyncStatus();

    // Recurring templates are a separate owner-scoped cloud table.
    void window.PenvoriaRecurring?.loadForUser(account.id);

    // Retry any recovered unsynced months.
    void flushCloudQueue();
  } catch (error) {
    releaseAccountEditLock();
    console.error("Cloud loading failed:", error);

    cloud.ready = false;

    document.body.classList.remove("authenticated", "auth-pending");

    document.body.classList.add("auth-locked");

    authScreen.hidden = false;
    hideStartupScreen();

    setAuthMessage("Could not load budgets. " + error.message, true);

    setCloudStatus("Cloud connection failed", true);
  } finally {
    loadingAccount = false;
  }
}

/* ==========================================
   9. AUTHENTICATION
   ========================================== */

function setAuthMode(mode) {
  authMode = mode;

  const signup = mode === "signup";

  document.querySelector("#authHeading").textContent = signup
    ? "Create your account"
    : "Welcome back";

  document.querySelector("#authSubtitle").textContent = signup
    ? "Create an account to save your monthly budgets."
    : "Sign in to access your finances.";

  document.querySelector("#authSwitchText").textContent = signup
    ? "Already have an account?"
    : "Don't have an account?";

  document.querySelector("#authSwitch").textContent = signup
    ? "Sign in"
    : "Create account";

  authSubmit.textContent = signup ? "Create account" : "Sign in";

  document.querySelector("#authPassword").autocomplete = signup
    ? "new-password"
    : "current-password";

  setAuthMessage("");
}

document.querySelector("#authSwitch").addEventListener("click", () => {
  setAuthMode(authMode === "login" ? "signup" : "login");
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!cloud.client?.auth) {
    setAuthMessage("Supabase is not connected. Refresh the page.", true);
    return;
  }

  const email = document.querySelector("#authEmail").value.trim();

  const password = document.querySelector("#authPassword").value;

  authSubmit.disabled = true;

  setAuthMessage("Please wait...");

  try {
    if (authMode === "signup") {
      const { data: result, error } = await cloud.client.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin + window.location.pathname,
        },
      });

      if (error) throw error;

      if (result.session) {
        await loadAccount();
      } else {
        setAuthMessage(
          "Check your email for the confirmation link, then sign in.",
        );
      }
    } else {
      const { error } = await cloud.client.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      await loadAccount();
    }
  } catch (error) {
    setAuthMessage(error.message, true);
  } finally {
    authSubmit.disabled = false;
  }
});

/* ==========================================
   10. SAFE LOGOUT
   ========================================== */

document.querySelector("#logoutBtn").addEventListener("click", async () => {
  if (!cloud.user) return;

  // Never discard unsynced edits during logout.
  if (Object.keys(cloud.drafts).length) {
    await flushCloudQueue();

    if (Object.keys(cloud.drafts).length) {
      alert(
        "Unsynced changes remain. " +
          "Connect to the internet or resolve the conflict " +
          "before logging out. " +
          "You can export a backup now.",
      );

      return;
    }
  }

  await cloud.pending;

  const { error } = await cloud.client.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  showLogin();
});

/* ==========================================
   11. CONNECTION & APP VISIBILITY
   ========================================== */

// Retry when internet returns.
window.addEventListener("online", () => {
  if (cloud.ready) {
    void flushCloudQueue();
  }
});

// Display offline status.
window.addEventListener("offline", updateSyncStatus);

// Retry when returning to the iPhone app.
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && cloud.ready) {
    void flushCloudQueue();
  }
});

/* ==========================================
   12. INITIALIZE SUPABASE
   ========================================== */

async function initializeCloud() {
  document.body.classList.add("auth-pending");

  authScreen.hidden = true;
  authSubmit.disabled = true;

  if (startupScreen) {
    startupScreen.hidden = false;
  }

  try {
    if (
      !config?.url ||
      !config?.publishableKey ||
      config.url.includes("YOUR_PROJECT_ID") ||
      config.publishableKey.includes("YOUR_SUPABASE")
    ) {
      throw new Error(
        "Set your Supabase URL and publishable key in config.js.",
      );
    }

    if (typeof window.supabase?.createClient !== "function") {
      throw new Error("Supabase library could not load.");
    }

    cloud.client = window.supabase.createClient(
      config.url,
      config.publishableKey,
    );

    if (!cloud.client?.auth) {
      throw new Error("Supabase authentication failed.");
    }

    cloud.client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        const hadDrafts = Object.keys(cloud.drafts).length > 0;

        showLogin();

        if (hadDrafts) {
          setAuthMessage(
            "Signed out. Sign back in to recover pending changes saved on this device.",
            true,
          );
        }
      } else if (
        event === "SIGNED_IN" &&
        cloud.user?.id &&
        session?.user?.id &&
        cloud.user.id !== session.user.id
      ) {
        showLogin();

        setAuthMessage(
          "Account changed in another tab. Refresh to load its budgets.",
          true,
        );
      }
    });

    const { data, error } = await cloud.client.auth.getSession();

    if (error) throw error;

    authSubmit.disabled = false;

    if (data.session) {
      await loadAccount();
    } else {
      showLogin();
    }
  } catch (error) {
    console.error("Startup error:", error);

    cloud.ready = false;

    document.body.classList.remove("auth-pending");

    document.body.classList.add("auth-locked");

    authScreen.hidden = false;
    hideStartupScreen();

    authSubmit.disabled = !cloud.client?.auth;

    setAuthMessage(error.message, true);
  }
}

void initializeCloud();
``````

### `config.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/config.js)

``````javascript
"use strict";

// Penvoria - Public Supabase configuration

window.PENVORIA_CONFIG = {
  url: "https://thzscsrwvnmlclvnivvf.supabase.co",
  publishableKey: "REDACTED_SUPABASE_PUBLISHABLE_KEY_INSERT_YOUR_OWN",
};
``````

### `conflict-recovery.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/conflict-recovery.js)

``````javascript
"use strict";

/*
  Penvoria v1.1 — Cloud Conflict Recovery
  Requires app.js and cloud.js to load first.
*/

(() => {
  const cloud = window.penvoriaCloud;
  const toolbar = document.querySelector(".cloud-toolbar");

  if (!cloud || !toolbar || typeof writeMonth !== "function") {
    return;
  }

  /* ==========================================
     SAFE CLOUD COMPARISON
     ========================================== */

  async function readCloudMonth(key, userId) {
    const { data: row, error } = await cloud.client
      .from("monthly_budgets")
      .select("data,revision")
      .eq("user_id", userId)
      .eq("month", `${key}-01`)
      .maybeSingle();

    if (error) throw error;
    return row;
  }

  function checkSnapshot(snapshot) {
    if (
      !cloud.ready ||
      !cloud.user ||
      !navigator.onLine ||
      cloud.recoveryError ||
      !snapshot ||
      !validMonth(snapshot.month) ||
      cloud.user.id !== snapshot.userId ||
      !cloud.conflicts.has(snapshot.month) ||
      !cloud.drafts[snapshot.month] ||
      cloud.drafts[snapshot.month].token !== snapshot.localToken
    ) {
      throw new Error(
        "This conflict has changed or the connection " +
          "is unavailable. Review it again.",
      );
    }
  }

  async function inspectConflict(key) {
    if (
      !validMonth(key) ||
      !cloud.ready ||
      !cloud.user ||
      !cloud.conflicts.has(key) ||
      cloud.recoveryError ||
      !navigator.onLine
    ) {
      throw new Error("This month is not available for conflict review.");
    }

    await cloud.pending;

    const userId = cloud.user.id;
    const draft = cloud.drafts[key];

    if (!draft) {
      throw new Error("The unsynced local draft is unavailable.");
    }

    const row = await readCloudMonth(key, userId);

    const snapshot = {
      month: key,
      userId,
      localToken: draft.token,
      originalBaseRevision: draft.baseRevision,
      cloudRevision: row?.revision ?? null,
      localData: JSON.parse(JSON.stringify(normalizeMonth(draft.data))),
      cloudData: row
        ? JSON.parse(JSON.stringify(normalizeMonth(row.data)))
        : null,
      inspectedAt: new Date().toISOString(),
    };

    checkSnapshot(snapshot);
    return snapshot;
  }

  /* ==========================================
     EXPLICIT RESOLUTION
     ========================================== */

  async function resolveConflict(snapshot, choice) {
    if (!["local", "cloud"].includes(choice)) {
      throw new Error("Invalid recovery choice.");
    }

    await cloud.pending;
    checkSnapshot(snapshot);

    const key = snapshot.month;
    const userId = snapshot.userId;

    const row = await readCloudMonth(key, userId);

    checkSnapshot(snapshot);

    // Refuse to act on a stale comparison.
    if ((row?.revision ?? null) !== snapshot.cloudRevision) {
      throw new Error(
        "The cloud changed since your comparison. " +
          "Review the versions again before continuing.",
      );
    }

    if (choice === "local") {
      const draft = cloud.drafts[key];

      // Uses cloud.js's existing revision-checked writer.
      const result = await writeMonth(
        key,
        {
          data: JSON.parse(JSON.stringify(normalizeMonth(draft.data))),
          baseRevision: snapshot.cloudRevision,
        },
        userId,
      );

      if (result.conflict) {
        throw new Error(
          "The cloud changed while saving. " +
            "The newer version was not overwritten.",
        );
      }

      cloud.versions[key] = result.revision;

      const newest = cloud.drafts[key];

      if (newest?.token === snapshot.localToken) {
        delete cloud.drafts[key];
      } else if (newest) {
        // Preserve edits made during the request.
        newest.baseRevision = result.revision;
      }

      cloud.conflicts.delete(key);

      if (!storeDrafts()) {
        cloud.recoveryError = true;

        throw new Error(
          "The cloud was updated, but local recovery " +
            "storage failed. Export a backup before closing.",
        );
      }
    } else {
      // First update persistent storage successfully.
      // Only then discard the in-memory local draft.
      const remainingDrafts = {
        ...cloud.drafts,
      };

      delete remainingDrafts[key];

      try {
        const storageKey = draftStorageKey(userId);

        if (Object.keys(remainingDrafts).length) {
          localStorage.setItem(storageKey, JSON.stringify(remainingDrafts));
        } else {
          localStorage.removeItem(storageKey);
        }
      } catch (error) {
        throw new Error(
          "Could not update local recovery storage. " +
            "The draft is still preserved: " +
            error.message,
        );
      }

      delete cloud.drafts[key];
      cloud.conflicts.delete(key);

      cloud.versions[key] = row?.revision ?? null;

      if (row) {
        state.months[key] = normalizeMonth(row.data);
      } else {
        delete state.months[key];
      }
    }

    updateSyncStatus();
    render();

    void flushCloudQueue();
  }

  /* ==========================================
     RECOVERY BUTTON AND DIALOG
     ========================================== */

  const reviewButton = document.createElement("button");

  reviewButton.type = "button";
  reviewButton.className = "secondary";
  reviewButton.textContent = "Review sync conflict";
  reviewButton.hidden = true;

  toolbar.appendChild(reviewButton);

  const dialog = document.createElement("dialog");
  dialog.id = "penvoriaConflictDialog";
  dialog.setAttribute("aria-labelledby", "pcr-title");

  dialog.innerHTML = `
    <div class="pcr-wrap">

      <div class="pcr-heading">
        <h2 id="pcr-title">
          Resolve sync conflict
        </h2>

        <button
          type="button"
          class="secondary"
          id="pcr-close"
        >
          Close
        </button>
      </div>

      <p>
        Compare both copies before deciding.
        Penvoria will not merge or replace
        financial records automatically.
      </p>

      <label>
        Conflicted month

        <select
          id="pcr-month"
          aria-label="Conflicted month"
        ></select>
      </label>

      <p
        id="pcr-message"
        role="status"
        aria-live="polite"
      ></p>

      <div id="pcr-compare" hidden>

        <div class="pcr-columns">

          <section>
            <h3>Unsynced local version</h3>

            <div id="pcr-local-summary"></div>

            <details>
              <summary>View all local records</summary>
              <pre id="pcr-local-json"></pre>
            </details>
          </section>

          <section>
            <h3>Current cloud version</h3>

            <div id="pcr-cloud-summary"></div>

            <details>
              <summary>View all cloud records</summary>
              <pre id="pcr-cloud-json"></pre>
            </details>
          </section>

        </div>

        <p class="pcr-warning">
          Download both versions before resolving.
          Keep cloud discards the unsynced local draft.
          Use local replaces the cloud month.
        </p>

        <button
          id="pcr-backup"
          type="button"
          class="secondary"
        >
          Download both copies (JSON)
        </button>

        <label class="pcr-check">
          <input
            type="checkbox"
            id="pcr-saved"
            disabled
          >

          I verified that the backup was saved
          and can be opened.
        </label>

        <div class="pcr-actions">

          <button
            id="pcr-keep-cloud"
            type="button"
            disabled
          >
            Keep cloud version
          </button>

          <button
            id="pcr-keep-local"
            type="button"
            disabled
          >
            Use local version
          </button>

        </div>
      </div>
    </div>
  `;

  document.body.appendChild(dialog);

  /* ==========================================
     STYLING
     ========================================== */

  const style = document.createElement("style");

  style.textContent = `
    #penvoriaConflictDialog {
      width: min(95vw, 940px);
      max-height: 90dvh;
      overflow: auto;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: var(--panel);
      color: var(--text);
    }

    #penvoriaConflictDialog::backdrop {
      background: rgba(0, 0, 0, 0.65);
    }

    .pcr-wrap {
      padding: 20px;
    }

    .pcr-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .pcr-heading h2 {
      margin: 0;
    }

    .pcr-wrap select {
      display: block;
      width: 100%;
      max-width: 300px;
      padding: 9px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--text);
      font-size: 16px;
    }

    .pcr-columns {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 16px 0;
    }

    .pcr-columns section {
      min-width: 0;
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 12px;
    }

    .pcr-columns h3 {
      margin: 0 0 10px;
    }

    .pcr-columns pre {
      max-height: 240px;
      overflow: auto;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font-size: 12px;
    }

    .pcr-warning {
      padding: 10px;
      border: 1px solid #c58a30;
      border-radius: 8px;
    }

    .pcr-check {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin: 14px 0;
    }

    .pcr-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .pcr-actions button {
      padding: 10px 12px;
    }

    #pcr-message {
      min-height: 1.2em;
    }

    #pcr-message[data-error="true"] {
      color: var(--danger, #d25b58);
    }

    #penvoriaConflictDialog [hidden],
    .cloud-toolbar > button[hidden] {
      display: none !important;
    }

    @media (max-width: 650px) {
      .pcr-columns {
        grid-template-columns: 1fr;
      }

      .pcr-wrap {
        padding: 14px;
      }
    }
  `;

  document.head.appendChild(style);

  /* ==========================================
     UI LOGIC
     ========================================== */

  const el = (id) => dialog.querySelector("#" + id);

  const monthSelect = el("pcr-month");
  const message = el("pcr-message");
  const compare = el("pcr-compare");
  const checkbox = el("pcr-saved");

  const keepCloud = el("pcr-keep-cloud");
  const keepLocal = el("pcr-keep-local");

  let snapshot = null;
  let busy = false;
  let requestId = 0;
  let backupRequested = false;

  function notice(text, error = false) {
    message.textContent = text;
    message.dataset.error = error ? "true" : "false";
  }

  function invalidate() {
    requestId++;

    snapshot = null;
    backupRequested = false;

    checkbox.checked = false;
    checkbox.disabled = true;

    keepCloud.disabled = true;
    keepLocal.disabled = true;

    compare.hidden = true;
  }

  function summary(record) {
    if (!record) {
      return "No month record currently exists in the cloud.";
    }

    return ["income", "needs", "expenses", "savings"]
      .map((type) => {
        const list = Array.isArray(record[type]) ? record[type] : [];

        const total = list.reduce(
          (sum, item) => sum + Number(item.amount || 0),
          0,
        );

        return `${type}: ${list.length} entries, ` + `MVR ${total.toFixed(2)}`;
      })
      .join("\n");
  }

  async function loadMonth() {
    invalidate();

    const currentRequest = requestId;

    notice("Reading latest cloud records...");

    try {
      const result = await inspectConflict(monthSelect.value);

      if (requestId !== currentRequest || !dialog.open) {
        return;
      }

      snapshot = result;

      const localSummary = el("pcr-local-summary");
      const cloudSummary = el("pcr-cloud-summary");

      localSummary.textContent = summary(result.localData);

      cloudSummary.textContent = summary(result.cloudData);

      localSummary.style.whiteSpace = "pre-line";
      cloudSummary.style.whiteSpace = "pre-line";

      el("pcr-local-json").textContent = JSON.stringify(
        result.localData,
        null,
        2,
      );

      el("pcr-cloud-json").textContent = JSON.stringify(
        result.cloudData,
        null,
        2,
      );

      compare.hidden = false;

      notice("Compare both versions and save a backup before choosing.");
    } catch (error) {
      if (requestId === currentRequest) {
        notice(error.message, true);
      }
    }
  }

  function updateButtons() {
    const allowed = !!snapshot && checkbox.checked && backupRequested && !busy;

    keepCloud.disabled = !allowed;
    keepLocal.disabled = !allowed;
  }

  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 30000);
  }

  async function downloadBackup() {
    if (!snapshot || busy) return;

    const contents = JSON.stringify(
      {
        application: "Penvoria",
        type: "sync-conflict-backup",
        exported_at: new Date().toISOString(),
        snapshot,
      },
      null,
      2,
    );

    const filename =
      `penvoria-conflict-${snapshot.month}-` + `${Date.now()}.json`;

    const blob = new Blob([contents], { type: "application/json" });

    try {
      const isIOS =
        /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      if (
        isIOS &&
        navigator.share &&
        navigator.canShare &&
        typeof File !== "undefined"
      ) {
        const file = new File([blob], filename, { type: blob.type });

        if (
          navigator.canShare({
            files: [file],
          })
        ) {
          await navigator.share({
            files: [file],
            title: "Penvoria conflict backup",
          });
        } else {
          saveBlob(blob, filename);
        }
      } else {
        saveBlob(blob, filename);
      }

      backupRequested = true;
      checkbox.disabled = false;

      notice("Check that the JSON backup was saved and opens correctly.");
    } catch (error) {
      notice("Backup could not be saved: " + error.message, true);
    }
  }

  async function resolve(choice) {
    if (!snapshot || !checkbox.checked || !backupRequested || busy) {
      return;
    }

    const action =
      choice === "local"
        ? "Replace the cloud month with your local version?"
        : "Discard the local draft and keep the cloud version?";

    if (
      !window.confirm(action + "\n\nConfirm that you have saved both versions.")
    ) {
      return;
    }

    busy = true;
    el("pcr-close").disabled = true;
    updateButtons();

    const current = snapshot;

    try {
      await resolveConflict(current, choice);

      if (cloud.user?.id !== current.userId) {
        return;
      }

      invalidate();

      notice("Conflict resolved. Check the sync status before closing.");

      refresh();
    } catch (error) {
      notice(error.message, true);
      invalidate();
    } finally {
      busy = false;
      el("pcr-close").disabled = false;
      updateButtons();
    }
  }

  function refresh() {
    const keys = cloud.ready && cloud.user ? [...cloud.conflicts].sort() : [];

    reviewButton.hidden = keys.length === 0;

    if (!dialog.open) return;

    const previous = monthSelect.value;

    monthSelect.replaceChildren();

    for (const key of keys) {
      const option = document.createElement("option");

      option.value = key;
      option.textContent = key;

      monthSelect.appendChild(option);
    }

    if (keys.includes(previous)) {
      monthSelect.value = previous;
    }

    if (!keys.length) {
      invalidate();

      notice("No unresolved conflicts for this account.");
    }
  }

  /* ==========================================
     EVENT LISTENERS
     ========================================== */

  reviewButton.addEventListener("click", () => {
    dialog.showModal();
    refresh();

    if (monthSelect.value) {
      void loadMonth();
    }
  });

  el("pcr-close").addEventListener("click", () => dialog.close());

  dialog.addEventListener("close", invalidate);

  dialog.addEventListener("cancel", (event) => {
    if (busy) event.preventDefault();
  });

  monthSelect.addEventListener("change", () => {
    if (!busy) void loadMonth();
  });

  el("pcr-backup").addEventListener("click", () => void downloadBackup());

  checkbox.addEventListener("change", updateButtons);

  keepCloud.addEventListener("click", () => void resolve("cloud"));

  keepLocal.addEventListener("click", () => void resolve("local"));

  // Watch existing status and login changes.
  const status = document.getElementById("cloudStatus");

  if (status) {
    new MutationObserver(refresh).observe(status, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
    });
  }

  new MutationObserver(refresh).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });

  refresh();
})();
``````

### `entry-date-picker.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/entry-date-picker.css)

``````css
/* Entry form calendar: matches Penvoria light/dark theme. */
#formFields .pd-trigger {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  min-height: 46px;
  padding: 11px 13px;
  text-align: left;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
}

.pd-trigger > svg:first-child { color: var(--accent); flex: none; }
.pd-trigger .pd-date-text { min-width: 0; flex: 1; }
.pd-trigger .pd-chevron { flex: none; color: var(--muted); }
.pd-trigger[aria-expanded="true"] {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent2);
}
.pd-trigger[aria-expanded="true"] .pd-chevron { transform: rotate(180deg); }

/* Calendar stays inside the modal instead of overflowing the iPhone viewport. */
#formFields .pd-panel {
  width: 100%;
  min-width: 0;
  padding: 14px;
  margin: 5px 0 0;
  border: 1px solid var(--border);
  border-radius: 14px;
  color: var(--text);
  background: var(--panel);
  box-shadow: 0 10px 28px #102a3a14;
}
#formFields .pd-panel[hidden] { display: none !important; }
.pd-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  background: var(--accent2);
  border-radius: 10px;
  color: var(--accent);
}
.pd-heading-icon { font-size: 14px; }
.pd-month { font-weight: 800; flex: 1; font-size: 14px; }
.pd-month-label { font-size: 10px; font-weight: 700; opacity: .85; }

.pd-weekdays, .pd-days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 3px;
}
.pd-weekdays { margin: 12px 0 5px; text-align: center; }
.pd-weekdays span { font-size: 11px; color: var(--muted); font-weight: 700; padding: 5px 0; }
#formFields .pd-day {
  display: grid;
  place-items: center;
  width: 100%;
  min-width: 0;
  min-height: 38px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  color: var(--text);
  font-size: 13px;
  font-weight: 650;
  line-height: 1;
  touch-action: manipulation;
}
#formFields .pd-day:hover { background: var(--accent2); color: var(--accent); }
#formFields .pd-day.is-today:not(.is-selected) {
  border-color: var(--accent);
  color: var(--accent);
}
#formFields .pd-day.is-selected,
#formFields .pd-day.is-selected:hover {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
}
body.dark #formFields .pd-day.is-selected,
html.dark #formFields .pd-day.is-selected { color: #102b28; }
.pd-hint { color: var(--muted); font-size: 11px; line-height: 1.4; margin: 10px 4px 0; }
@media (max-width: 700px) {
  #formFields .pd-trigger { min-height: 46px; font-size: 16px; }
  #formFields .pd-panel { padding: 11px; }
  #formFields .pd-day { min-height: 41px; font-size: 14px; }
  .pd-month-label { display: none; }
}
``````

### `entry-date-picker.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/entry-date-picker.js)

``````javascript
"use strict";

/*
  Penvoria entry-date calendar.
  Progressive enhancement: without this script, the native
  date input in app.js still works. The selected budget month
  remains the only selectable month.
*/
(() => {
  const pad = (number) => String(number).padStart(2, "0");
  const validMonth = (value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
  const formatDay = (monthKey, day) => monthKey + "-" + pad(day);

  function dateInMonth(value, monthKey, maxDay) {
    if (!new RegExp("^" + monthKey + "-\\d{2}$").test(value)) return false;
    const day = Number(value.slice(-2));
    return Number.isInteger(day) && day >= 1 && day <= maxDay;
  }

  function displayDate(value) {
    const pieces = value.split("-").map(Number);
    const date = new Date(pieces[0], pieces[1] - 1, pieces[2], 12);
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(date);
  }

  function mount(root) {
    if (!root) return;

    const input = root.querySelector('input[type="date"][name="date"]');
    if (!input || input.dataset.penvoriaPicker) return;

    const monthKey = String(input.min || "").slice(0, 7);
    if (!validMonth(monthKey) || String(input.max || "").slice(0, 7) !== monthKey) {
      // Preserve the native picker when range constraints differ.
      return;
    }

    const year = Number(monthKey.slice(0, 4));
    const monthNumber = Number(monthKey.slice(5, 7));
    const lastDay = new Date(year, monthNumber, 0).getDate();
    const selected = dateInMonth(input.value, monthKey, lastDay) ? input.value : "";
    const monthTitle = new Intl.DateTimeFormat("en-GB", {
      month: "long",
      year: "numeric"
    }).format(new Date(year, monthNumber - 1, 1, 12));

    input.dataset.penvoriaPicker = "true";
    input.type = "hidden";
    input.hidden = true;
    input.required = false;

    const label = root.querySelector('label[for="f_date"]');
    if (label) label.htmlFor = "pd-trigger";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.id = "pd-trigger";
    trigger.className = "pd-trigger";
    trigger.setAttribute("aria-haspopup", "true");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", "pd-calendar");
    trigger.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="5" width="18" height="16" rx="2"/>' +
      '<path d="M7 3v4M17 3v4M3 10h18"/></svg>' +
      '<span class="pd-date-text"></span>' +
      '<svg class="pd-chevron" width="16" height="16" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<path d="m6 9 6 6 6-6"/></svg>';

    const panel = document.createElement("div");
    panel.id = "pd-calendar";
    panel.className = "pd-panel";
    panel.hidden = true;
    panel.setAttribute("role", "group");
    panel.setAttribute("aria-label", "Choose a date in " + monthTitle);

    const field = input.closest(".field");
    if (!field) return;
    input.insertAdjacentElement("afterend", trigger);
    trigger.insertAdjacentElement("afterend", panel);

    function updateTrigger() {
      const text = trigger.querySelector(".pd-date-text");
      text.textContent = input.value ? displayDate(input.value) : "Choose a date";
      trigger.setAttribute("aria-label", "Date: " + text.textContent + ". Choose date");
    }

    function buildCalendar() {
      const firstWeekday = (new Date(year, monthNumber - 1, 1, 12).getDay() + 6) % 7;
      const selectedDay = dateInMonth(input.value, monthKey, lastDay)
        ? Number(input.value.slice(-2))
        : 0;
      const currentLocal = new Date();
      const isCurrentMonth =
        currentLocal.getFullYear() === year &&
        currentLocal.getMonth() + 1 === monthNumber;

      let dates = "";
      for (let i = 0; i < firstWeekday; i++) {
        dates += '<span class="pd-empty" aria-hidden="true"></span>';
      }

      for (let day = 1; day <= lastDay; day++) {
        const value = formatDay(monthKey, day);
        const isSelected = day === selectedDay;
        const isToday = isCurrentMonth && day === currentLocal.getDate();
        const fullDate = new Intl.DateTimeFormat("en-GB", {
          weekday: "long", day: "numeric", month: "long", year: "numeric"
        }).format(new Date(year, monthNumber - 1, day, 12));

        dates += '<button type="button" class="pd-day' +
          (isSelected ? " is-selected" : "") +
          (isToday ? " is-today" : "") +
          '" data-pd-day="' + day + '" data-pd-value="' + value + '"' +
          ' aria-label="Select ' + fullDate + '"' +
          ' aria-pressed="' + String(isSelected) + '"' +
          (isToday ? ' aria-current="date"' : "") +
          ' tabindex="' + (day === (selectedDay || 1) ? "0" : "-1") + '">' +
          day + "</button>";
      }

      panel.innerHTML =
        '<div class="pd-heading">' +
        '<span class="pd-heading-icon" aria-hidden="true">◈</span>' +
        '<span class="pd-month">' + monthTitle + '</span>' +
        '<span class="pd-month-label">Budget month</span></div>' +
        '<div class="pd-weekdays" aria-hidden="true">' +
        ["M", "T", "W", "T", "F", "S", "S"].map((day) => "<span>" + day + "</span>").join("") +
        '</div><div class="pd-days">' + dates + '</div>' +
        '<p class="pd-hint">To choose another month, change the month at the top of the page.</p>';
    }

    function closeCalendar(restoreFocus) {
      if (panel.hidden) return;
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }

    function openCalendar() {
      buildCalendar();
      panel.hidden = false;
      trigger.setAttribute("aria-expanded", "true");

      // Scroll only inside the entry modal; do not move the iOS dashboard.
      requestAnimationFrame(() => {
        if (panel.hidden) return;
        const modal = panel.closest(".modal");
        if (modal) {
          const panelBottom = panel.getBoundingClientRect().bottom;
          const modalBottom = modal.getBoundingClientRect().bottom - 72;
          if (panelBottom > modalBottom) {
            modal.scrollTop += panelBottom - modalBottom + 12;
          }
        }
      });
    }

    trigger.addEventListener("click", () => {
      if (panel.hidden) openCalendar();
      else closeCalendar(false);
    });

    panel.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-pd-day]");
      if (!button || !panel.contains(button)) return;
      const value = button.dataset.pdValue;
      if (!dateInMonth(value, monthKey, lastDay)) return;

      input.value = value;
      input.dispatchEvent(new Event("change", { bubbles: true }));
      updateTrigger();
      closeCalendar(true);
    });

    // Arrow keys navigate the grid without changing the actual date.
    panel.addEventListener("keydown", (event) => {
      const button = event.target.closest("button[data-pd-day]");
      if (!button) return;
      const current = Number(button.dataset.pdDay);
      const steps = {
        ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7
      };
      let next = current;
      if (Object.hasOwn(steps, event.key)) next += steps[event.key];
      else if (event.key === "Home") next -= (firstDayColumn(current));
      else if (event.key === "End") next += (6 - firstDayColumn(current));
      else return;
      event.preventDefault();

      next = Math.max(1, Math.min(lastDay, next));
      panel.querySelectorAll("button[data-pd-day]").forEach((dayButton) => {
        dayButton.tabIndex = Number(dayButton.dataset.pdDay) === next ? 0 : -1;
      });
      panel.querySelector('button[data-pd-day="' + next + '"]')?.focus();
    });

    function firstDayColumn(day) {
      return (new Date(year, monthNumber - 1, day, 12).getDay() + 6) % 7;
    }

    const outsideClick = (event) => {
      if (panel.hidden || !field.isConnected) return;
      if (!field.contains(event.target)) closeCalendar(false);
    };

    const escapeCalendar = (event) => {
      if (event.key !== "Escape" || panel.hidden) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      closeCalendar(true);
    };

    // Closing the parent entry modal or replacing its fields
    // disposes document listeners to avoid accumulating handlers.
    const observer = new MutationObserver(() => {
      if (!field.isConnected) {
        document.removeEventListener("pointerdown", outsideClick);
        document.removeEventListener("keydown", escapeCalendar, true);
        observer.disconnect();
      }
    });
    observer.observe(root, { childList: true });
    document.addEventListener("pointerdown", outsideClick);
    document.addEventListener("keydown", escapeCalendar, true);

    updateTrigger();
  }

  window.PenvoriaDatePicker = { mount };
})();
``````

### `export.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/export.js)

``````javascript
"use strict";

/* ==========================================
   PENVORIA - CSV / PDF / JSON EXPORT
   ========================================== */

(() => {
  const formatSelect = document.getElementById("exportFormat");
  const exportButton = document.getElementById("exportReportBtn");

  if (!formatSelect || !exportButton) return;

  const monthlyTypes = [
    ["income", "Income"],
    ["needs", "Needs budget"],
    ["expenses", "Expense"],
    ["savings", "Savings"],
  ];

  // Format MVR amounts for exported files.
  const amount = (value) => {
    if (value === "" || value === null || value === undefined) {
      return "";
    }

    const number = Number(value);

    return Number.isFinite(number) ? number.toFixed(2) : "";
  };

  // Export all recorded months in chronological order.
  const monthsInOrder = () =>
    Object.entries(state.months || {})
      .filter(([key]) => /^\d{4}-(0[1-9]|1[0-2])$/.test(key))
      .sort(([a], [b]) => a.localeCompare(b));

  // Convert Penvoria's records into report rows.
  function getTransactions() {
    const result = [];

    for (const [monthKey, record] of monthsInOrder()) {
      for (const [type, label] of monthlyTypes) {
        const items = Array.isArray(record?.[type]) ? record[type] : [];

        for (const item of items) {
          const category =
            type === "needs" || type === "expenses"
              ? categoryName(item, type)
              : "";

          result.push({
            month: monthKey,
            type: label,

            description: String(item.title || category || ""),

            category,
            date: String(item.date || ""),

            planned:
              type === "income" || type === "needs" || type === "savings"
                ? amount(item.amount)
                : "",

            received:
              type === "income" ? amount(item.received ?? item.amount) : "",

            spent: type === "expenses" ? amount(item.amount) : "",

            transferred:
              type === "savings" ? amount(item.transferred ?? 0) : "",
          });
        }
      }
    }

    return result;
  }

  /* ==========================================
     CSV EXPORT
     ========================================== */

  function csvCell(value) {
    let text = String(value ?? "");

    // Prevent spreadsheet applications from
    // interpreting descriptions as formulas.
    if (/^\s*[=+\-@\t\r]/.test(text)) {
      text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
  }

  function createCSV(rows) {
    const headers = [
      "Month",
      "Type",
      "Description",
      "Category",
      "Date",
      "Planned (MVR)",
      "Received (MVR)",
      "Spent (MVR)",
      "Transferred (MVR)",
    ];

    const table = [
      headers,

      ...rows.map((row) => [
        row.month,
        row.type,
        row.description,
        row.category,
        row.date,
        row.planned,
        row.received,
        row.spent,
        row.transferred,
      ]),
    ];

    // UTF-8 BOM improves compatibility with Excel.
    return (
      "\uFEFF" + table.map((row) => row.map(csvCell).join(",")).join("\r\n")
    );
  }

  /* ==========================================
     PDF EXPORT
     ========================================== */

  function createPDF(rows) {
    const jsPDF = window.jspdf?.jsPDF;

    if (!jsPDF) {
      throw new Error(
        "PDF library did not load. " + "Check your connection and refresh.",
      );
    }

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    if (typeof pdf.autoTable !== "function") {
      throw new Error(
        "PDF table library did not load. " +
          "Check your connection and refresh.",
      );
    }

    const pageHeight = pdf.internal.pageSize.getHeight();

    const pageWidth = pdf.internal.pageSize.getWidth();

    let y = 18;

    // Report title.
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);

    pdf.text("Penvoria - Financial Report", 12, y);

    y += 8;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);

    pdf.text(
      `Generated: ${new Date().toLocaleDateString("en-GB")} | Currency: MVR`,
      12,
      y,
    );

    y += 12;

    // Create a section for each month.
    for (const [monthKey, record] of monthsInOrder()) {
      const monthRows = rows.filter((row) => row.month === monthKey);

      if (y > pageHeight - 56) {
        pdf.addPage();
        y = 18;
      }

      const normalized = {
        income: Array.isArray(record?.income) ? record.income : [],

        needs: Array.isArray(record?.needs) ? record.needs : [],

        expenses: Array.isArray(record?.expenses) ? record.expenses : [],

        savings: Array.isArray(record?.savings) ? record.savings : [],
      };

      const figures = totals(normalized);

      // Month heading.
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(13);

      pdf.text(monthLabel(monthKey), 12, y);

      y += 7;

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(9);

      // Summary: income and expenses.
      pdf.text(
        `Income planned: ${amount(figures.income)}   ` +
          `Received: ${amount(figures.incomeReceived)}   ` +
          `Expenses: ${amount(figures.expenses)}`,
        12,
        y,
      );

      y += 5;

      // Summary: needs and savings.
      pdf.text(
        `Needs planned: ${amount(figures.needBudget)}   ` +
          `Savings planned: ${amount(figures.savings)}   ` +
          `Transferred: ${amount(figures.savingsTransferred)}`,
        12,
        y,
      );

      y += 5;

      pdf.text(
        `Monthly cash remainder: ${amount(figures.cashRemainder)} MVR`,
        12,
        y,
      );

      y += 5;

      if (!monthRows.length) {
        pdf.text("No transactions recorded.", 12, y + 3);

        y += 13;
        continue;
      }

      // A multipage transaction table.
      pdf.autoTable({
        startY: y,

        margin: {
          left: 12,
          right: 12,
          top: 18,
          bottom: 17,
        },

        head: [
          [
            "Date",
            "Type",
            "Description",
            "Category",
            "Planned",
            "Received",
            "Spent",
            "Transferred",
          ],
        ],

        body: monthRows.map((row) => [
          row.date,
          row.type,
          row.description,
          row.category,
          row.planned,
          row.received,
          row.spent,
          row.transferred,
        ]),

        theme: "striped",

        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: "linebreak",
        },

        headStyles: {
          fillColor: [17, 121, 111],
          textColor: 255,
        },

        columnStyles: {
          0: { cellWidth: 23 },
          1: { cellWidth: 26 },
          4: { halign: "right" },
          5: { halign: "right" },
          6: { halign: "right" },
          7: { halign: "right" },
        },
      });

      y = (pdf.lastAutoTable?.finalY || y) + 12;
    }

    // Add page numbers.
    const pageCount = pdf.getNumberOfPages();

    for (let page = 1; page <= pageCount; page++) {
      pdf.setPage(page);

      pdf.setFontSize(8);
      pdf.setTextColor(110);

      pdf.text(
        `Penvoria | Page ${page} of ${pageCount}`,
        pageWidth - 12,
        pageHeight - 8,
        {
          align: "right",
        },
      );
    }

    return pdf.output("blob");
  }

  /* ==========================================
     DOWNLOAD / iPHONE SHARE
     ========================================== */

  /* ==========================================
   DOWNLOAD / iPHONE SHARE
   ========================================== */

  async function deliver(blob, filename) {
    // Detect iPhone or iPad.
    const isIOS =
      /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    // Only use the Share menu on iPhone/iPad.
    // Windows and desktop browsers download normally.
    if (
      isIOS &&
      typeof File !== "undefined" &&
      typeof navigator.canShare === "function" &&
      typeof navigator.share === "function"
    ) {
      const file = new File([blob], filename, { type: blob.type });

      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "Penvoria Export",
          });

          return;
        } catch (error) {
          if (error.name === "AbortError") {
            return;
          }

          console.warn("Share failed. Using download instead.", error);
        }
      }
    }

    // Normal browser download.
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);

    link.click();

    link.remove();

    // Release temporary file URL.
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 5000);
  }

  /* ==========================================
     EXPORT BUTTON HANDLER
     ========================================== */

  exportButton.addEventListener("click", async () => {
    if (!window.penvoriaCloud?.ready || !window.penvoriaCloud?.user) {
      alert("Please sign in and wait for " + "cloud data to load.");

      return;
    }

    const months = monthsInOrder();

    if (!months.length) {
      alert("There are no months to export.");

      return;
    }

    const format = formatSelect.value;

    const stamp = new Date().toISOString().slice(0, 10);

    exportButton.disabled = true;

    const oldLabel = exportButton.textContent;

    exportButton.textContent = "Preparing...";

    try {
      if (format === "json") {
        // Preserve the full JSON recovery backup.
        const backup = {
          application: "Penvoria",
          format_version: 1,
          exported_at: new Date().toISOString(),
          month_count: months.length,
          months: state.months,
        };

        const blob = new Blob([JSON.stringify(backup, null, 2)], {
          type: "application/json",
        });

        await deliver(blob, `penvoria-backup-${stamp}.json`);
      } else {
        const rows = getTransactions();

        if (!rows.length) {
          alert("There are no transactions " + "to include in a report.");

          return;
        }

        if (format === "csv") {
          const blob = new Blob([createCSV(rows)], {
            type: "text/csv;charset=utf-8",
          });

          await deliver(blob, `penvoria-transactions-${stamp}.csv`);
        } else if (format === "pdf") {
          const blob = createPDF(rows);

          await deliver(blob, `penvoria-report-${stamp}.pdf`);
        } else {
          throw new Error("Choose a supported export format.");
        }
      }
    } catch (error) {
      console.error("Penvoria export failed:", error);

      alert(`Export failed: ${error.message}`);
    } finally {
      exportButton.disabled = false;
      exportButton.textContent = oldLabel;
    }
  });
})();
``````

### `favicon.svg`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/favicon.svg)

``````xml

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">

  <rect width="64" height="64" rx="15" fill="#127b70"></rect>

  <path d="M32 10 L51 32 L32 54 L13 32 Z" fill="none" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"></path>

  <path d="M32 20 L42 32 L32 44 L22 32 Z" fill="#ffffff"></path>

</svg>
``````

### `features.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/features.css)

``````css
/* ==========================================
   PENVORIA - CATEGORY BUDGET WARNINGS
   Improvement 4
   ========================================== */

.penvoria-alert-summary {
  border-left: 4px solid #d99a32;
}

.penvoria-alert-heading {
  display: flex;
  align-items: center;
  gap: 14px;
}

.penvoria-alert-heading h2 {
  margin: 0 0 4px;
}

.penvoria-alert-heading .panel-sub {
  margin: 0;
}

.penvoria-alert-symbol {
  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 36px;
  height: 36px;

  border-radius: 50%;

  background: rgba(217, 154, 50, 0.12);
  color: #b77b1f;

  font-size: 20px;
  font-weight: 800;
}

.penvoria-alert-summary .hint {
  margin-top: 12px;
}

.penvoria-budget-alert-list {
  display: grid;
  gap: 12px;
}

.penvoria-budget-alert {
  padding: 16px;

  border: 1px solid var(--border);
  border-left: 4px solid #d99a32;
  border-radius: 11px;

  background: var(--panel);
}

.penvoria-budget-alert.is-critical {
  border-left-color: #d46262;
}

.penvoria-budget-alert-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;

  margin-bottom: 12px;
}

.penvoria-budget-alert-top strong {
  font-size: 14px;
}

.penvoria-budget-alert-status {
  padding: 5px 9px;

  border-radius: 20px;

  background: rgba(217, 154, 50, 0.12);
  color: #b77b1f;

  font-size: 11px;
  font-weight: 700;
}

.is-critical .penvoria-budget-alert-status {
  background: rgba(212, 98, 98, 0.12);
  color: #d46262;
}

.penvoria-budget-alert-details {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;

  margin-bottom: 9px;

  font-size: 12px;
}

.penvoria-budget-alert-details span {
  color: var(--muted);
}

.penvoria-budget-alert-progress {
  height: 9px;

  border-radius: 20px;
  overflow: hidden;

  background: var(--border);
}

.penvoria-budget-alert-progress div {
  height: 100%;
  border-radius: 20px;
  background: #d99a32;
}

.is-critical .penvoria-budget-alert-progress div {
  background: #d46262;
}

.penvoria-budget-alert-message {
  margin: 9px 0 0;
  font-size: 12px;
  color: var(--muted);
}

/* ==========================================
   PENVORIA - MONTHLY FINANCIAL ANALYTICS
   Improvement 5
   ========================================== */

/* Analytics summary cards */

.pa-insights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}

.pa-insight {
  display: flex;
  flex-direction: column;
  gap: 6px;

  min-width: 0;
  padding: 16px;

  border: 1px solid var(--border);
  border-radius: 12px;

  background: var(--bg);
}

.pa-insight span {
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}

.pa-insight strong {
  font-size: 20px;
  font-weight: 800;
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}

.pa-note {
  margin: 13px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--muted);
}

.pa-empty {
  padding: 20px;
  color: var(--muted);
  text-align: center;
  font-size: 13px;
}

/* Chart legend */

.pa-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;

  margin: 16px 0;
}

.pa-legend span {
  display: inline-flex;
  align-items: center;
  gap: 7px;

  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
}

.pa-key {
  width: 11px;
  height: 11px;
  border-radius: 3px;
}

.pa-key-income,
.pa-bar-income {
  background: #148b7e;
}

.pa-key-expenses,
.pa-bar-expenses {
  background: #d46262;
}

.pa-key-savings,
.pa-bar-savings {
  background: #667cdb;
}

/* Monthly bar chart */

.pa-chart-scroll {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
}

.pa-chart {
  display: grid;

  grid-template-columns: repeat(var(--pa-month-count, 6), minmax(0, 1fr));

  gap: 12px;
  padding: 5px 2px 10px;
}

.pa-month-column {
  width: 100%;
  min-width: 0;
  max-width: 90px;

  margin: 0 auto;
}

.pa-bars {
  display: flex;
  align-items: flex-end;
  gap: 5px;

  width: 100%;
  height: 170px;

  padding: 0 4px;
  border-bottom: 1px solid var(--border);
}

.pa-bar {
  flex: 1;
  min-width: 0;

  border-radius: 5px 5px 0 0;
  transition: height 0.2s ease;
}

.pa-month-name {
  display: block;
  margin-top: 9px;

  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
}

/* Category spending breakdown */

.pa-category-list {
  display: grid;
  gap: 17px;
}

.pa-category-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 12px;

  margin-bottom: 8px;
}

.pa-category-header span {
  font-size: 13px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.pa-category-header strong {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.pa-category-track {
  height: 9px;
  width: 100%;

  border-radius: 99px;
  overflow: hidden;
  background: var(--border);
}

.pa-category-track > div {
  height: 100%;
  border-radius: 99px;
  background: var(--accent);
}

/* ==========================================
   PENVORIA - EXPENSE SEARCH & FILTERS
   Improvement 6
   ========================================== */

#pef-controls {
  margin: 18px 0;
  padding: 17px;

  border: 1px solid var(--border);
  border-radius: 12px;

  background: var(--bg);
}

/* Desktop filter layout */
.pef-grid {
  display: grid;

  grid-template-columns:
    minmax(180px, 1.5fr)
    minmax(140px, 1fr)
    minmax(130px, 1fr)
    minmax(130px, 1fr);

  gap: 12px;
  align-items: end;
}

.pef-field {
  display: flex;
  flex-direction: column;
  gap: 7px;

  min-width: 0;
}

.pef-field span {
  color: var(--muted);

  font-size: 12px;
  font-weight: 700;
}

.pef-field input,
.pef-field select {
  display: block;

  width: 100%;
  max-width: 100%;
  min-width: 0;
  min-height: 44px;

  padding: 10px 12px;

  border: 1px solid var(--border);
  border-radius: 10px;

  background: var(--panel);
  color: var(--text);

  font-size: 14px;
  line-height: 1.4;

  box-sizing: border-box;
}

.pef-field input:focus,
.pef-field select:focus {
  border-color: var(--accent);
}

.pef-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 10px;
  margin-top: 14px;
}

#pef-summary {
  color: var(--muted);

  font-size: 12px;
  font-weight: 600;
}

#pef-clear {
  min-height: 38px;
  padding: 8px 13px;

  font-size: 12px;
  font-weight: 700;
}

#pef-results {
  min-width: 0;
}

/* Tablet layout */
@media (max-width: 1100px) {
  .pef-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* iPhone layout */
@media (max-width: 700px) {
  #pef-controls {
    padding: 13px;
    margin: 14px 0;
  }

  .pef-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 12px;
  }

  .pef-search,
  .pef-category {
    grid-column: 1 / -1;
  }

  .pef-field input,
  .pef-field select {
    min-height: 46px;

    /* Prevent automatic iPhone input zoom */
    font-size: 16px !important;
  }

  .pef-footer {
    align-items: flex-start;
  }

  #pef-summary {
    width: 100%;
    line-height: 1.6;
  }

  #pef-clear {
    width: 100%;
    min-height: 42px;
  }
}

/* ==========================================
   PENVORIA - QUICK EXPENSE ENTRY
   Improvement 7
   ========================================== */

/* Keep the desktop interface unchanged */
.pqe-panel {
  display: none;
}

@media (max-width: 700px) {
  .pqe-panel {
    display: block;
    padding: 18px;
    margin-bottom: 20px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--panel);
  }

  .pqe-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 17px;
  }

  .pqe-heading h2 {
    margin: 0 0 4px;
    font-size: 18px;
    font-weight: 750;
  }

  .pqe-heading .panel-sub {
    margin: 0;
  }

  .pqe-bolt {
    display: grid;
    place-items: center;
    flex-shrink: 0;

    width: 36px;
    height: 36px;

    border-radius: 11px;
    background: var(--accent2);
    font-size: 19px;
  }

  .pqe-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .pqe-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-width: 0;
  }

  .pqe-field[hidden] {
    display: none !important;
  }

  .pqe-field span {
    font-size: 13px;
    font-weight: 650;
    color: var(--text);
  }

  .pqe-field input,
  .pqe-field select {
    display: block;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    min-height: 48px;

    padding: 11px 13px;

    /* Prevent iPhone focus zoom */
    font-size: 16px !important;
    line-height: 1.4;

    border: 1px solid var(--border);
    border-radius: 11px;

    background: var(--bg);
    color: var(--text);
    box-sizing: border-box;
  }

  .pqe-field input:focus,
  .pqe-field select:focus {
    border-color: var(--accent);
  }

  .pqe-footer {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 19px;
  }

  .pqe-footer small {
    font-size: 12px;
    color: var(--muted);
  }

  .pqe-footer button {
    width: 100%;
    min-height: 48px;
    font-size: 15px;
  }

  .pqe-message {
    margin: 10px 0 0;
    font-size: 12px;
    color: var(--accent);
  }

  .pqe-message:empty {
    display: none;
  }

  .pqe-message.pqe-error {
    color: var(--danger);
  }
}

/* ==========================================
   PENVORIA - EXPORT FORMAT SELECTOR
   ========================================== */

.export-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.export-format {
  min-width: 0;
  max-width: 220px;
  min-height: 38px;

  padding: 8px 11px;

  border: 1px solid var(--border);
  border-radius: 9px;

  background: var(--panel);
  color: var(--text);

  font-size: 13px;
  font-weight: 600;
}

.export-controls .backup-btn {
  min-height: 38px;
  padding: 8px 14px;
}

/* ==========================================
   PENVORIA v1.1 - REPORT RANGE CONTROLS
   ========================================== */

.export-controls {
  flex-wrap: wrap;
}

.report-range-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}

.report-range-controls select,
.report-range-controls input {
  max-width: 100%;
  min-height: 38px;
  padding: 7px 10px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--panel);
  color: var(--text);
  font: inherit;
  font-size: 13px;
}

.report-month-label {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
  font-size: 12px;
}

.report-range-controls[hidden],
.report-month-label[hidden],
#rangeExportBtn[hidden],
#exportReportBtn[hidden] {
  display: none !important;
}

@media (max-width: 700px) {
  .report-range-controls {
    width: 100%;
  }

  .report-scope-label,
  .report-scope-label select {
    width: 100%;
  }

  .report-range-controls select,
  .report-range-controls input {
    font-size: 16px;
  }

  .report-month-label {
    flex: 1 1 130px;
  }

  .report-month-label input {
    min-width: 0;
    flex: 1;
  }

  #rangeExportBtn {
    flex: 1 1 100%;
  }
}

@media (max-width: 700px) {
  #cloudStatus {
    flex: 1 0 100%;
  }

  .export-controls {
    width: 100%;
  }

  .export-format {
    flex: 1;
    max-width: none;
    font-size: 16px;
  }

  .export-controls .backup-btn {
    flex-shrink: 0;
    min-height: 42px;
  }
}

/* iPhone layout */

@media (max-width: 700px) {
  .pa-insights-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .pa-insight {
    padding: 12px;
  }

  .pa-insight strong {
    font-size: 16px;
  }

  .pa-insight:last-child {
    grid-column: 1 / -1;
  }

  .pa-chart-scroll {
    overscroll-behavior-x: contain;
  }

  .pa-bars {
    height: 145px;
  }

  .pa-category-header strong {
    font-size: 11px;
  }
}

@media (max-width: 700px) {
  .penvoria-budget-alert {
    padding: 13px;
  }

  .penvoria-budget-alert-details {
    flex-direction: column;
    gap: 4px;
  }
}

@media (max-width: 700px) {
  .backup-btn {
    padding: 8px 11px;
    font-size: 11px;
  }

  .cloud-status {
    min-width: 0;
    font-size: 11px;
  }
}

/* ==========================================
   PENVORIA - CLOUD REFRESH ICON
   ========================================== */

/* Replace Refresh text with icon */
#cloudRefreshBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  width: 44px;
  height: 44px;
  padding: 0;

  border: 1px solid var(--border);
  border-radius: 11px;

  background: var(--panel);
  color: var(--accent);

  font-size: 0 !important;
  cursor: pointer;

  -webkit-tap-highlight-color: transparent;
}

/* Circular refresh symbol */
#cloudRefreshBtn::before {
  content: "↻";

  display: block;
  font-family: system-ui, sans-serif;
  font-size: 27px;
  font-weight: 400;
  line-height: 1;
}

/* Loading animation */
#cloudRefreshBtn:disabled::before {
  animation: penvoria-refresh-spin 0.8s linear infinite;
}

@keyframes penvoria-refresh-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Mobile cloud status alignment */
@media (max-width: 700px) {
  body .cloud-toolbar {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 44px;
    align-items: center;
    gap: 10px;
  }

  #cloudStatus {
    grid-column: 1;
    grid-row: 1;

    min-width: 0;
    flex: none;
    overflow-wrap: anywhere;
  }

  #cloudRefreshBtn {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
  }

  /* Keep export controls below */
  .cloud-toolbar > .export-controls {
    grid-column: 1 / -1;
    grid-row: 2;

    width: 100%;
  }
}
``````

### `features.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/features.js)

``````javascript
"use strict";

/* ==========================================
   PENVORIA - FEATURE MODULE (v1.0)
   Category alerts, analytics, filters, quick expense
   Loads after app.js and before cloud.js.
   ========================================== */

(function installPenvoriaFeatures() {
  if (window.__penvoriaFeaturesV1Installed) return;

  const app = document.getElementById("app");
  if (!app) {
    console.error("Penvoria features could not find #app.");
    return;
  }

  window.__penvoriaFeaturesV1Installed = true;

  const coreRender = render;
  const filters = { search: "", category: "", from: "", to: "" };
  let selectedFilterMonth = month;

  /* ------------------------------------------
     1. CATEGORY BUDGET WARNINGS
     ------------------------------------------ */

  function budgetWarnings(values) {
    return (values.categoryBudgets || [])
      .filter(
        (item) =>
          Number.isFinite(Number(item.planned)) && Number(item.planned) > 0,
      )
      .map((item) => ({
        ...item,
        usage: Number(item.spent) / Number(item.planned),
      }))
      .filter((item) => Number.isFinite(item.usage) && item.usage >= 0.8)
      .sort((a, b) => b.usage - a.usage);
  }

  function warningMessage(item) {
    if (item.usage > 1) {
      return "Over budget by " + money(item.spent - item.planned);
    }

    if (item.usage >= 1) {
      return "Monthly allocation fully used";
    }

    return money(item.planned - item.spent) + " remaining";
  }

  function overviewWarnings(values) {
    const warnings = budgetWarnings(values);
    if (!warnings.length) return "";

    const critical = warnings.filter((item) => item.usage >= 1).length;

    const approaching = warnings.length - critical;

    const message = [
      critical ? `${critical} reached or exceeded their budgets` : "",
      approaching ? `${approaching} approaching their limits` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    return `
      <section class="panel penvoria-alert-summary">
        <div class="penvoria-alert-heading">
          <span
            class="penvoria-alert-symbol"
            aria-hidden="true"
          >!</span>

          <div>
            <h2>Category budget alerts</h2>
            <p class="panel-sub">${message}</p>
          </div>
        </div>

        <p class="hint">
          Open Spending to review your category
          allocations and remaining balances.
        </p>
      </section>
    `;
  }

  function spendingWarnings(values) {
    const warnings = budgetWarnings(values);
    if (!warnings.length) return "";

    const cards = warnings
      .map((item) => {
        const critical = item.usage >= 1;

        const label =
          item.usage > 1
            ? "Over budget"
            : critical
              ? "Limit reached"
              : "Approaching limit";

        const percentage = (item.usage * 100).toFixed(1);
        const width = Math.min(100, item.usage * 100).toFixed(2);

        return `
          <div class="penvoria-budget-alert ${
            critical ? "is-critical" : "is-warning"
          }">

            <div class="penvoria-budget-alert-top">
              <strong>
                ${escapeHtml(item.category)}
              </strong>

              <span class="penvoria-budget-alert-status">
                ${label}
              </span>
            </div>

            <div class="penvoria-budget-alert-details">
              <span>
                ${money(item.spent)}
                of
                ${money(item.planned)}
                spent
              </span>

              <strong>${percentage}% used</strong>
            </div>

            <div class="penvoria-budget-alert-progress">
              <div style="width:${width}%"></div>
            </div>

            <p class="penvoria-budget-alert-message">
              ${warningMessage(item)}
            </p>
          </div>
        `;
      })
      .join("");

    return `
      <section class="panel penvoria-alert-panel">
        <div class="panel-head">
          <div>
            <h2>Category budget warnings</h2>

            <p class="panel-sub">
              Categories using 80% or more of
              their monthly allocations.
            </p>
          </div>
        </div>

        <div class="penvoria-budget-alert-list">
          ${cards}
        </div>
      </section>
    `;
  }

  /* ------------------------------------------
     2. MONTHLY FINANCIAL ANALYTICS
     ------------------------------------------ */

  function activeMonthRecords() {
    const types = ["income", "needs", "expenses", "savings"];

    return Object.entries(state.months || {})
      .filter(
        ([key, record]) =>
          /^\d{4}-(0[1-9]|1[0-2])$/.test(key) &&
          record &&
          types.some(
            (type) => Array.isArray(record[type]) && record[type].length > 0,
          ),
      )
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, record]) => ({
        key,

        values: totals(
          Object.fromEntries(
            types.map((type) => [
              type,
              Array.isArray(record[type]) ? record[type] : [],
            ]),
          ),
        ),
      }));
  }

  function shortMonth(key) {
    return new Date(`${key}-01T12:00:00`).toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
  }

  function trendChart(rows) {
    if (!rows.length) {
      return `
        <p class="pa-empty">
          Add financial entries to see your monthly trends.
        </p>
      `;
    }

    const scale = Math.max(
      1,
      ...rows
        .flatMap(({ values }) => [
          values.incomeReceived,
          values.expenses,
          values.savingsTransferred,
        ])
        .filter(Number.isFinite),
    );

    const series = [
      ["incomeReceived", "income", "Income received"],
      ["expenses", "expenses", "Expenses"],
      ["savingsTransferred", "savings", "Savings transferred"],
    ];

    const columns = rows
      .map(({ key, values }) => {
        const bars = series
          .map(([field, style, label]) => {
            const value = Math.max(0, Number(values[field]) || 0);

            const height = Math.min(100, (value / scale) * 100);

            const description = `${shortMonth(key)}: ${label}, ${money(value)}`;

            return `
              <div
                class="pa-bar pa-bar-${style}"
                style="height:${height.toFixed(3)}%"
                role="img"
                aria-label="${escapeHtml(description)}"
                title="${escapeHtml(description)}"
              ></div>
            `;
          })
          .join("");

        return `
          <div class="pa-month-column">
            <div class="pa-bars">${bars}</div>

            <span class="pa-month-name">
              ${escapeHtml(shortMonth(key))}
            </span>
          </div>
        `;
      })
      .join("");

    return `
      <div class="pa-legend" aria-label="Chart legend">
        <span>
          <i class="pa-key pa-key-income"></i>
          Income received
        </span>

        <span>
          <i class="pa-key pa-key-expenses"></i>
          Expenses
        </span>

        <span>
          <i class="pa-key pa-key-savings"></i>
          Savings transferred
        </span>
      </div>

      <div
        class="pa-chart-scroll"
        role="region"
        aria-label="Financial trends by month"
        tabindex="0"
      >
        <div
          class="pa-chart"
          style="
            --pa-month-count:${rows.length};
            min-width:${Math.max(300, rows.length * 72)}px
          "
        >
          ${columns}
        </div>
      </div>

      <p class="pa-note">
        Last ${rows.length}
        month${rows.length === 1 ? "" : "s"} with recorded
        activity. Bars use a common MVR scale,
        up to ${money(scale)}.
      </p>
    `;
  }

  function categoryBreakdown(record) {
    const totalsByCategory = new Map();

    for (const expense of record.expenses || []) {
      const value = Number(expense.amount);

      if (!Number.isFinite(value) || value <= 0) {
        continue;
      }

      const category = categoryName(expense, "expenses");

      totalsByCategory.set(
        category,
        (totalsByCategory.get(category) || 0) + value,
      );
    }

    const ranked = [...totalsByCategory.entries()].sort((a, b) => b[1] - a[1]);

    if (!ranked.length) {
      return `
        <p class="pa-empty">
          No expenses recorded for
          ${escapeHtml(monthLabel(month))}.
        </p>
      `;
    }

    const grandTotal = ranked.reduce((sum, [, value]) => sum + value, 0);

    const remaining = ranked
      .slice(5)
      .reduce((sum, [, value]) => sum + value, 0);

    const visible =
      remaining > 0
        ? [...ranked.slice(0, 5), ["Other categories combined", remaining]]
        : ranked.slice(0, 5);

    return `
      <div class="pa-category-list">
        ${visible
          .map(([category, value]) => {
            const percent = Math.min(
              100,
              Math.max(0, (value / grandTotal) * 100),
            );

            return `
              <div class="pa-category-row">
                <div class="pa-category-header">
                  <span>
                    ${escapeHtml(category)}
                  </span>

                  <strong>
                    ${money(value)}
                    · ${percent.toFixed(1)}%
                  </strong>
                </div>

                <div
                  class="pa-category-track"
                  role="img"
                  aria-label="${escapeHtml(
                    category,
                  )}: ${percent.toFixed(1)}% of monthly expenses"
                >
                  <div
                    style="width:${percent.toFixed(2)}%"
                  ></div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function analyticsHTML() {
    const currentRecord = data(month);
    const current = totals(currentRecord);
    const recent = activeMonthRecords().slice(-6);

    const savingsRate =
      current.incomeReceived > 0
        ? (current.savingsTransferred / current.incomeReceived) * 100
        : null;

    return `
      <section class="panel pa-insights-panel">
        <div class="panel-head">
          <div>
            <h2>Financial analytics</h2>

            <p class="panel-sub">
              Actual money received, spent,
              and transferred for
              ${escapeHtml(monthLabel(month))}.
            </p>
          </div>
        </div>

        <div class="pa-insights-grid">
          <div class="pa-insight">
            <span>Income received</span>
            <strong>
              ${money(current.incomeReceived)}
            </strong>
          </div>

          <div class="pa-insight">
            <span>Total expenses</span>
            <strong>${money(current.expenses)}</strong>
          </div>

          <div class="pa-insight">
            <span>Savings transferred</span>
            <strong>
              ${money(current.savingsTransferred)}
            </strong>
          </div>

          <div class="pa-insight">
            <span>Monthly cash remainder</span>

            <strong class="${
              current.cashRemainder < 0 ? "negative" : "positive"
            }">
              ${money(current.cashRemainder)}
            </strong>
          </div>

          <div class="pa-insight">
            <span>Actual savings rate</span>

            <strong>
              ${savingsRate === null ? "—" : `${savingsRate.toFixed(1)}%`}
            </strong>
          </div>
        </div>

        <p class="pa-note">
          Cash remainder excludes balances carried
          in from other months. Savings rate is
          transferred savings divided by received income.
        </p>
      </section>

      <section class="panel pa-insights-panel">
        <h2>Monthly trends</h2>

        <p class="panel-sub">
          Compare up to six months of actual income,
          expenses, and savings transfers.
        </p>

        ${trendChart(recent)}
      </section>

      <section class="panel pa-insights-panel">
        <h2>Spending by category</h2>

        <p class="panel-sub">
          Expense breakdown for
          ${escapeHtml(monthLabel(month))}.
          Change the month at the top of the page
          to view another.
        </p>

        ${categoryBreakdown(currentRecord)}
      </section>
    `;
  }

  /* ------------------------------------------
     3. EXPENSE SEARCH / FILTERS
     ------------------------------------------ */

  function resetFilters() {
    filters.search = "";
    filters.category = "";
    filters.from = "";
    filters.to = "";
  }

  function matchingExpenses() {
    const query = filters.search.trim().toLocaleLowerCase();

    return data().expenses.filter((expense) => {
      const category = categoryName(expense, "expenses");

      const title = String(expense.title || "");

      const date = String(expense.date || "");

      return (
        (!query ||
          `${title} ${category}`.toLocaleLowerCase().includes(query)) &&
        (!filters.category || category === filters.category) &&
        (!filters.from || date >= filters.from) &&
        (!filters.to || date <= filters.to)
      );
    });
  }

  function refreshExpenseResults() {
    if (view !== "spending") return;

    const results = document.getElementById("pef-results");

    const summary = document.getElementById("pef-summary");

    if (!results || !summary) return;

    const all = data().expenses;
    const matched = matchingExpenses();

    results.innerHTML = matched.length
      ? entryTable(matched, "expenses")
      : `
        <div class="empty">
          <strong>
            ${all.length ? "No matching expenses" : "No expenses yet"}
          </strong>

          ${
            all.length
              ? "Try changing your search or filters."
              : "Add your first expense to get started."
          }
        </div>
      `;

    summary.textContent =
      `Showing ${matched.length} of ${all.length} expenses · ` +
      `Filtered total: ${money(total(matched))}`;
  }

  function mountExpenseFilters() {
    const panel = [...app.querySelectorAll(".panel")].find(
      (node) =>
        node.querySelector(".panel-head h2")?.textContent.trim() ===
        "All expenses",
    );

    if (!panel) return;

    const heading = panel.querySelector(".panel-head");

    const originalTable = heading?.nextElementSibling;

    if (
      !heading ||
      !originalTable ||
      !originalTable.matches(".table-wrap, .empty")
    ) {
      console.warn("Penvoria could not locate the All Expenses table.");

      return;
    }

    const categories = [
      ...new Set(data().expenses.map((item) => categoryName(item, "expenses"))),
    ].sort((a, b) => a.localeCompare(b));

    if (filters.category && !categories.includes(filters.category)) {
      filters.category = "";
    }

    const [year, monthNumber] = month.split("-").map(Number);

    const lastDay = new Date(year, monthNumber, 0).getDate();

    const minDate = `${month}-01`;

    const maxDate = `${month}-${String(lastDay).padStart(2, "0")}`;

    const controls = document.createElement("div");

    controls.id = "pef-controls";

    controls.innerHTML = `
      <div class="pef-grid">
        <label class="pef-field pef-search">
          <span>Search expenses</span>

          <input
            id="pef-search"
            type="search"
            placeholder="Description or category"
            autocomplete="off"
            value="${escapeHtml(filters.search)}"
          >
        </label>

        <label class="pef-field pef-category">
          <span>Category</span>

          <select id="pef-category">
            <option value="">
              All categories
            </option>

            ${categories
              .map(
                (category) => `
                  <option
                    value="${escapeHtml(category)}"
                    ${category === filters.category ? "selected" : ""}
                  >
                    ${escapeHtml(category)}
                  </option>
                `,
              )
              .join("")}
          </select>
        </label>

        <label class="pef-field">
          <span>From date</span>

          <input
            id="pef-from"
            type="date"
            min="${minDate}"
            max="${maxDate}"
            value="${escapeHtml(filters.from)}"
          >
        </label>

        <label class="pef-field">
          <span>To date</span>

          <input
            id="pef-to"
            type="date"
            min="${minDate}"
            max="${maxDate}"
            value="${escapeHtml(filters.to)}"
          >
        </label>
      </div>

      <div class="pef-footer">
        <span
          id="pef-summary"
          role="status"
          aria-live="polite"
        ></span>

        <button
          id="pef-clear"
          type="button"
          class="secondary"
        >
          Clear filters
        </button>
      </div>
    `;

    heading.after(controls);

    const results = document.createElement("div");

    results.id = "pef-results";
    controls.after(results);

    originalTable.remove();

    refreshExpenseResults();
  }

  function updateFilterState(target) {
    if (target.id === "pef-search") {
      filters.search = target.value;
    }

    if (target.id === "pef-category") {
      filters.category = target.value;
    }

    if (target.id === "pef-from") {
      filters.from = target.value;
    }

    if (target.id === "pef-to") {
      filters.to = target.value;
    }
  }

  /* ------------------------------------------
     4. QUICK EXPENSE
     ------------------------------------------ */

  function quickExpenseDate(selectedMonth) {
    if (selectedMonth === todayMonth()) {
      return (
        `${selectedMonth}-` + String(new Date().getDate()).padStart(2, "0")
      );
    }

    return `${selectedMonth}-01`;
  }

  function quickExpenseHTML() {
    const options = CATEGORIES.map(
      (category) => `
          <option value="${escapeHtml(category)}">
            ${escapeHtml(category)}
          </option>
        `,
    ).join("");

    return `
      <section
        class="panel pqe-panel"
        aria-labelledby="pqe-title"
      >
        <div class="pqe-heading">
          <div>
            <h2 id="pqe-title">Quick expense</h2>

            <p class="panel-sub">
              Save an expense without opening a popup.
            </p>
          </div>

          <span
            class="pqe-bolt"
            aria-hidden="true"
          >⚡</span>
        </div>

        <form id="pqe-form" autocomplete="off">
          <div class="pqe-grid">
            <label class="pqe-field">
              <span>Amount (MVR)</span>

              <input
                name="amount"
                type="text"
                inputmode="decimal"
                placeholder="0.00"
                autocomplete="off"
                required
                aria-label="Expense amount in MVR"
                maxlength="15"
              >
            </label>

            <label class="pqe-field">
              <span>Category</span>

              <select
                id="pqe-category"
                name="category"
                required
              >
                <option
                  value=""
                  selected
                  disabled
                >
                  Choose category
                </option>

                ${options}
              </select>
            </label>

            <label
              class="pqe-field pqe-full"
              id="pqe-custom-row"
              hidden
            >
              <span>Custom category</span>

              <input
                id="pqe-custom"
                name="customCategory"
                type="text"
                maxlength="60"
                placeholder="Enter your category"
              >
            </label>

            <label class="pqe-field pqe-full">
              <span>Description (optional)</span>

              <input
                name="title"
                type="text"
                maxlength="80"
                placeholder="What did you spend on?"
              >
            </label>
          </div>

          <div class="pqe-footer">
            <small>
              Date: ${quickExpenseDate(month)}
              · ${escapeHtml(monthLabel(month))}
            </small>

            <button
              class="primary"
              type="submit"
            >
              Save expense
            </button>
          </div>

          <p
            id="pqe-message"
            class="pqe-message"
            role="status"
            aria-live="polite"
          ></p>
        </form>
      </section>
    `;
  }

  function handleQuickExpenseSubmit(form) {
    const message = form.querySelector("#pqe-message");

    const fail = (text) => {
      message.textContent = text;
      message.classList.add("pqe-error");
    };

    if (!window.penvoriaCloud?.ready) {
      fail(
        "Your cloud data is not ready. " + "Please try again after it loads.",
      );

      return;
    }

    const raw = form.elements
      .namedItem("amount")
      .value.trim()
      .replace(",", ".");

    const expenseAmount = Number(raw);

    if (
      !/^\d+(?:\.\d{1,2})?$/.test(raw) ||
      !Number.isFinite(expenseAmount) ||
      expenseAmount <= 0
    ) {
      fail("Enter a valid amount, for example 125.50.");

      return;
    }

    const category = form.elements.namedItem("category").value;

    if (!CATEGORIES.includes(category)) {
      fail("Choose an expense category.");
      return;
    }

    const customCategory = form.elements
      .namedItem("customCategory")
      .value.trim();

    if (category === "Other / Custom" && !customCategory) {
      fail("Enter the name of your custom category.");
      return;
    }

    const description = form.elements.namedItem("title").value.trim();

    const expense = {
      id: makeId(),
      amount: round(expenseAmount),
      category,

      title:
        description ||
        (category === "Other / Custom" ? customCategory : category),

      date: quickExpenseDate(month),
      type: "other",
    };

    if (category === "Other / Custom") {
      expense.customCategory = customCategory;
    }

    expense.type = isNeed(expense) ? "need" : "other";

    // The core application already provides
    // the correct save and calculation logic.
    data().expenses.push(expense);
    save();

    // Close the mobile keyboard before rerendering.
    if (form.contains(document.activeElement)) {
      document.activeElement.blur();
    }

    render();

    const confirmation = document.getElementById("pqe-message");

    if (confirmation) {
      confirmation.classList.remove("pqe-error");

      confirmation.textContent =
        `${money(expense.amount)} added to ` +
        `${categoryName(expense, "expenses")}.`;
    }
  }

  /* ------------------------------------------
     5. ONE RENDER HOOK
     ------------------------------------------ */

  render = function (...args) {
    const result = coreRender(...args);

    // Keep filters within their selected month.
    if (month !== selectedFilterMonth) {
      selectedFilterMonth = month;
      resetFilters();
    }

    if (view === "dashboard") {
      const warnings = overviewWarnings(totals(data()));

      if (warnings) {
        app.insertAdjacentHTML("afterbegin", warnings);
      }
    } else if (view === "history") {
      app.insertAdjacentHTML("afterbegin", analyticsHTML());
    } else if (view === "spending") {
      const warnings = spendingWarnings(totals(data()));

      app.insertAdjacentHTML("afterbegin", quickExpenseHTML() + warnings);

      mountExpenseFilters();
    }

    return result;
  };

  /* ------------------------------------------
     6. DELEGATED EVENTS (BOUND ONCE)
     ------------------------------------------ */

  app.addEventListener("input", (event) => {
    if (!event.target.closest("#pef-controls")) {
      return;
    }

    updateFilterState(event.target);
    refreshExpenseResults();
  });

  app.addEventListener("change", (event) => {
    // Quick Expense custom category.
    if (event.target.id === "pqe-category") {
      const row = document.getElementById("pqe-custom-row");

      const input = document.getElementById("pqe-custom");

      if (!row || !input) return;

      const custom = event.target.value === "Other / Custom";

      row.hidden = !custom;
      input.required = custom;

      if (!custom) {
        input.value = "";
      }

      return;
    }

    // Expense filter changes.
    if (!event.target.closest("#pef-controls")) {
      return;
    }

    updateFilterState(event.target);
    refreshExpenseResults();
  });

  app.addEventListener("click", (event) => {
    if (!event.target.closest("#pef-clear")) {
      return;
    }

    resetFilters();

    for (const id of ["pef-search", "pef-category", "pef-from", "pef-to"]) {
      const field = document.getElementById(id);

      if (field) {
        field.value = "";
      }
    }

    refreshExpenseResults();
  });

  app.addEventListener("submit", (event) => {
    if (event.target.id !== "pqe-form") {
      return;
    }

    event.preventDefault();

    handleQuickExpenseSubmit(event.target);
  });
})();
``````

### `history-month-delete.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/history-month-delete.js)

``````javascript
"use strict";

/*
  Penvoria — revision-safe deletion
  of a full monthly budget from History.
*/

(() => {
  const root = document.getElementById("app");
  const cloud = window.penvoriaCloud;

  if (!root || !cloud) return;

  let selectedKey = null;
  let selectedUser = null;
  let localSnapshot = null;
  let busy = false;

  /* ======================================
     CONFIRMATION DIALOG
     ====================================== */

  const dialog = document.createElement("dialog");

  dialog.id = "monthDeleteDialog";
  dialog.setAttribute("aria-labelledby", "md-title");

  dialog.innerHTML = `
    <div class="md-content">
      <h2 id="md-title">Delete monthly budget</h2>

      <p id="md-month"></p>

      <p>
        This permanently deletes all income,
        needs, spending and savings recorded
        for this month. Recurring templates are kept.
        Months containing savings goal definitions cannot be
        deleted, even when the goals are archived.
      </p>

      
    <p>
        You can optionally download a backup
        before deleting this month.
        A backup is not required.
        </p>


      <button
        type="button"
        class="secondary"
        id="md-backup"
      >
        Download backup (optional)
      </button>

      
        <label class="md-confirm">
        <input
            type="checkbox"
            id="md-confirm"
        >

        I understand that deleting this month
        permanently removes its financial records
        and that a backup is optional.
        </label>


      <p
        id="md-status"
        role="status"
        aria-live="polite"
      ></p>

      <div class="md-actions">
        <button
          type="button"
          class="secondary"
          id="md-cancel"
        >
          Cancel
        </button>

        <button
          type="button"
          id="md-delete"
          disabled
        >
          Delete month permanently
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(dialog);

  /* ======================================
     STYLES
     ====================================== */

  const css = document.createElement("style");

  css.textContent = `
    #monthDeleteDialog {
      width: min(92vw, 470px);
      max-height: 85dvh;
      overflow: auto;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: var(--panel);
      color: var(--text);
    }

    #monthDeleteDialog::backdrop {
      background: #0009;
    }

    #monthDeleteDialog .md-content {
      padding: 20px;
    }

    #monthDeleteDialog .md-confirm {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin: 16px 0;
    }

    #monthDeleteDialog .md-confirm input {
      flex: none;
      margin-top: 4px;
    }

    #monthDeleteDialog .md-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    #monthDeleteDialog .md-actions button {
      min-height: 42px;
      padding: 9px 12px;
    }

    #md-delete:not(:disabled) {
      background: var(--danger, #c44);
      color: white;
      border: 0;
      border-radius: 8px;
    }

    #md-status {
      overflow-wrap: anywhere;
    }

    .history-row [data-delete-month] {
      margin-left: 8px;
      color: var(--danger, #c44);
    }
  `;

  document.head.appendChild(css);

  const $d = (selector) => dialog.querySelector(selector);

  const checkbox = $d("#md-confirm");
  const deleteButton = $d("#md-delete");
  const backupButton = $d("#md-backup");
  const cancelButton = $d("#md-cancel");
  const status = $d("#md-status");

  /* ======================================
     CLOUD SAFETY CHECK
     ====================================== */

  function assertSafe(key) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(key) || !state.months[key]) {
      throw new Error("The selected month is no longer available.");
    }

    // Goals live in the creation month. Never delete their owner record.
    if (!window.PenvoriaMonthDeleteSafety) {
      throw new Error("Month deletion safety checks are unavailable. Refresh Penvoria.");
    }
    window.PenvoriaMonthDeleteSafety.requireSafe(state.months, key);

    if (
      !cloud.ready ||
      !cloud.user ||
      !navigator.onLine ||
      cloud.recoveryError
    ) {
      throw new Error("Sign in and reconnect before deleting a month.");
    }

    if (
      cloud.syncing ||
      cloud.conflicts.size ||
      Object.keys(cloud.drafts).length
    ) {
      throw new Error(
        "Save or resolve all pending cloud changes " +
          "before deleting a month.",
      );
    }
  }

  function refreshButtons() {
    deleteButton.disabled = busy || !checkbox.checked;

    backupButton.disabled = busy;
    cancelButton.disabled = busy;
  }

  function beginDelete(key) {
    try {
      assertSafe(key);

      selectedKey = key;
      selectedUser = cloud.user.id;
      localSnapshot = JSON.stringify(state.months[key]);

      busy = false;

      checkbox.checked = false;
      checkbox.disabled = false;

      status.textContent = "";

      $d("#md-month").textContent = `Month: ${monthLabel(key)}`;

      refreshButtons();
      dialog.showModal();
    } catch (error) {
      alert(error.message);
    }
  }

  /* ======================================
     DOWNLOAD SINGLE-MONTH BACKUP
     ====================================== */

  function downloadViaLink(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = filename;

    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  async function downloadBackup() {
    if (busy || !selectedKey) return;

    const filename = `penvoria-${selectedKey}-before-delete.json`;

    const contents = JSON.stringify(
      {
        application: "Penvoria",
        type: "month-deletion-backup",
        exported_at: new Date().toISOString(),
        month: selectedKey,
        data: JSON.parse(localSnapshot),
      },
      null,
      2,
    );

    const blob = new Blob([contents], { type: "application/json" });

    try {
      if (
        navigator.share &&
        navigator.canShare &&
        typeof File !== "undefined"
      ) {
        const file = new File([blob], filename, { type: blob.type });

        if (
          navigator.canShare({
            files: [file],
          })
        ) {
          await navigator.share({
            files: [file],
            title: "Penvoria month backup",
          });
        } else {
          downloadViaLink(blob, filename);
        }
      } else {
        downloadViaLink(blob, filename);
      }

      checkbox.disabled = false;

      status.textContent =
        "Check the saved JSON file, then " + "tick the confirmation box.";
    } catch (error) {
      status.textContent = "Backup was not completed: " + error.message;
    }

    refreshButtons();
  }

  /* ======================================
     REVISION-CHECKED CLOUD DELETE
     ====================================== */

  async function permanentlyDelete() {
    if (busy || !checkbox.checked || !selectedKey) {
      return;
    }

    const key = selectedKey;
    const accountId = selectedUser;

    if (
      !confirm(
        `Permanently delete ${monthLabel(key)}?\n\n` +
          "This cannot be undone in Penvoria.",
      )
    ) {
      return;
    }

    busy = true;
    refreshButtons();

    status.textContent = "Checking the cloud revision...";

    try {
      await cloud.pending;

      assertSafe(key);

      if (
        cloud.user.id !== accountId ||
        JSON.stringify(state.months[key]) !== localSnapshot
      ) {
        throw new Error(
          "This account or month's data changed. " +
            "Cancel and review it again.",
        );
      }

      const expectedRevision = cloud.versions[key] ?? null;

      const { data: remote, error: readError } = await cloud.client
        .from("monthly_budgets")
        .select("revision,data")
        .eq("user_id", accountId)
        .eq("month", `${key}-01`)
        .maybeSingle();

      if (readError) throw readError;

      assertSafe(key);

      if (
        cloud.user.id !== accountId ||
        JSON.stringify(state.months[key]) !== localSnapshot
      ) {
        throw new Error(
          "This account or month's data changed. " +
            "Cancel and review it again.",
        );
      }

      // Also inspect the cloud copy; local data could be out of date.
      // Fail closed before invoking the destructive operation.
      if (remote) {
        window.PenvoriaMonthDeleteSafety.requireSafe(
          { [key]: remote.data }, key
        );
      }

      // Reject stale data from another device.
      if ((remote?.revision ?? null) !== expectedRevision) {
        throw new Error(
          "This month changed on another device. " +
            "Reload and review it before deleting.",
        );
      }

      if (remote) {
        status.textContent = "Deleting the selected month from Supabase...";

        const { data: removed, error: deleteError } = await cloud.client
          .from("monthly_budgets")
          .delete()
          .eq("user_id", accountId)
          .eq("month", `${key}-01`)
          .eq("revision", expectedRevision)
          .select("revision");

        if (deleteError) throw deleteError;

        if (!removed || removed.length !== 1) {
          throw new Error(
            "Deletion was not confirmed. The record " +
              "may have changed, or Supabase may need " +
              "a DELETE policy.",
          );
        }
      }

      // Never discard edits made during the request.
      if (
        !cloud.ready ||
        cloud.user?.id !== accountId ||
        cloud.drafts[key] ||
        cloud.conflicts.has(key)
      ) {
        throw new Error(
          "Cloud deletion may have completed, but " +
            "the account or local edits changed. " +
            "Reopen the account to reconcile.",
        );
      }

      delete state.months[key];
      delete cloud.versions[key];

      if (month === key) {
        month = todayMonth();
      }

      dialog.close();
      render();

      alert(
        `${monthLabel(key)} was deleted. ` +
          "No backup was required; this cannot be undone in Penvoria.",
      );
    } catch (error) {
      status.textContent = error.message || String(error);
    } finally {
      busy = false;
      refreshButtons();
    }
  }

  /* ======================================
     ADD DELETE BUTTON TO HISTORY
     ====================================== */

  const previousRender = render;

  render = function (...args) {
    const result = previousRender(...args);

    if (view === "history") {
      root
        .querySelectorAll(".history-row button[data-month]")
        .forEach((open) => {
          const key = open.dataset.month;

          if (open.parentElement.querySelector("[data-delete-month]")) {
            return;
          }

          const button = document.createElement("button");

          button.type = "button";
          button.className = "mini-btn";
          button.dataset.deleteMonth = key;
          button.textContent = "Delete month";

          open.insertAdjacentElement("afterend", button);
        });

      if (!root.querySelector(".history-row")) {
        root
          .querySelector(".history-list")
          ?.insertAdjacentHTML(
            "beforeend",
            '<div class="empty">No saved months to display.</div>',
          );
      }
    }

    return result;
  };

  /* ======================================
     EVENTS
     ====================================== */

  root.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-delete-month]");

    if (button) {
      beginDelete(button.dataset.deleteMonth);
    }
  });

  backupButton.addEventListener("click", () => void downloadBackup());

  checkbox.addEventListener("change", refreshButtons);

  deleteButton.addEventListener("click", () => void permanentlyDelete());

  cancelButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("cancel", (event) => {
    if (busy) event.preventDefault();
  });
})();
``````

### `index.html`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/index.html)

``````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />

    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover"
    />

    <title>Penvoria | Personal Finance</title>

    <!-- Penvoria iOS / PWA configuration -->
    <link rel="icon" type="image/svg+xml" href="favicon.svg" />

    <link rel="manifest" href="manifest.webmanifest" />

    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png" />

    <meta name="apple-mobile-web-app-capable" content="yes" />

    <meta name="apple-mobile-web-app-status-bar-style" content="default" />

    <meta name="apple-mobile-web-app-title" content="Penvoria" />

    <meta name="theme-color" content="#11796f" />

    <!-- Stylesheet -->
    <script src="theme.js"></script>
    <link rel="stylesheet" href="style.css" />
    <link rel="stylesheet" href="features.css" />
    <link rel="stylesheet" href="recurring.css" />
    <link rel="stylesheet" href="bills-calendar.css" />
    <link rel="stylesheet" href="savings-goals.css" />
    <link rel="stylesheet" href="spending-insights.css" />
    <link rel="stylesheet" href="entry-date-picker.css" />
    <link rel="stylesheet" href="budget-month-picker.css" />

    <!-- Supabase JavaScript -->
    <script
      src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"
      defer
    ></script>

    <!-- Application scripts -->
    <script src="config.js" defer></script>
    <script src="entry-date-picker.js" defer></script>
    <script src="app.js" defer></script>
    <script src="budget-month-picker.js" defer></script>
    <script src="modal-scroll-lock.js" defer></script>
    <script src="features.js" defer></script>
    <script src="upcoming-bills.js" defer></script>
    <script src="recurring-groups.js" defer></script>
    <script src="recurring.js" defer></script>
    <script src="bills-calendar.js" defer></script>
    <script src="bills-calendar-ui.js" defer></script>
    <script src="savings-goals-model.js" defer></script>
    <script src="savings-goals.js" defer></script>
    <script src="spending-insights-model.js" defer></script>
    <script src="spending-insights-ui.js" defer></script>
    <script src="cloud.js" defer></script>
    <script src="cloud-refresh.js" defer></script>
    <script src="conflict-recovery.js" defer></script>
    <script src="month-delete-safety.js" defer></script>
    <script src="history-month-delete.js" defer></script>

    <!-- PDF generation libraries -->
    <script
      src="https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js"
      defer
    ></script>

    <script
      src="https://cdn.jsdelivr.net/npm/jspdf-autotable@5.0.9/dist/jspdf.plugin.autotable.min.js"
      defer
    ></script>

    <!-- Penvoria export feature -->
    <script src="export.js" defer></script>
    <script src="report-range.js" defer></script>
    <script src="mobile-more-nav.js" defer></script>
    <script src="pwa.js" defer></script>
  </head>

  <body class="auth-pending">
    <!-- =====================================
       APPLICATION LOADING SCREEN
       ===================================== -->

    <div id="startupScreen" class="startup-screen">
      <div class="startup-content">
        <div class="startup-logo">◈</div>

        <h2>Penvoria</h2>

        <p>Loading your finances...</p>

        <div class="startup-spinner" role="status" aria-label="Loading"></div>
      </div>
    </div>

    <!-- =====================================
       LOGIN / REGISTRATION
       ===================================== -->

    <section id="authScreen" class="auth-screen" hidden>
      <div class="auth-card">
        <div class="auth-brand">
          <span class="auth-logo">◈</span>

          <div>
            <h1>Penvoria</h1>
            <p>Your money. Your plan.</p>
          </div>
        </div>

        <h2 id="authHeading">Welcome back</h2>

        <p id="authSubtitle" class="auth-subtitle">
          Sign in to access your finances.
        </p>

        <form id="authForm">
          <div class="field">
            <label for="authEmail"> Email address </label>

            <input
              id="authEmail"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div class="field">
            <label for="authPassword"> Password </label>

            <input
              id="authPassword"
              type="password"
              autocomplete="current-password"
              minlength="6"
              placeholder="Enter your password"
              required
            />
          </div>

          <p class="auth-switch" style="text-align: right; margin: 0 0 14px">
            <a
              href="reset-password.html"
              style="
                color: var(--accent);
                font-size: 13px;
                font-weight: 700;
                text-decoration: none;
              "
            >
              Forgot password?
            </a>
          </p>

          <p
            id="authMessage"
            class="auth-message"
            role="status"
            aria-live="polite"
          ></p>

          <button id="authSubmit" class="primary auth-submit" type="submit">
            Sign in
          </button>
        </form>

        <p class="auth-switch">
          <span id="authSwitchText"> Don't have an account? </span>

          <button id="authSwitch" type="button">Create account</button>
        </p>
      </div>
    </section>

    <!-- =====================================
       MAIN APPLICATION
       ===================================== -->

    <div class="shell">
      <!-- SIDEBAR -->
      <aside class="sidebar" id="sidebar">
        <!-- Brand -->
        <a class="brand" href="#dashboard">
          <span class="brand-icon">◈</span>

          <span class="brand-text">
            <span class="brand-name"> penvoria </span>

            <small class="brand-tagline"> PERSONAL FINANCE </small>
          </span>
        </a>

        <!-- Navigation -->
        <div class="nav-label">WORKSPACE</div>

        <nav aria-label="Main navigation">
          <button class="nav active" data-view="dashboard" type="button">
            ▦ <span>Overview</span>
          </button>

          <button class="nav" data-view="planning" type="button">
            ▤ <span>Planning</span>
          </button>

          <button class="nav" data-view="goals" type="button">◇ <span>Savings goals</span></button>

          <button class="nav" data-view="spending" type="button">
            ▣ <span>Spending</span>
          </button>

          <button class="nav" data-view="insights" type="button">▥ <span>Spending insights</span></button>

          <button class="nav" data-view="history" type="button">
            ◷ <span>Monthly history</span>
          </button>

          <button class="nav" data-view="recurring" type="button">
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 11a8 8 0 1 0-2 6" />
              <path d="M20 4v7h-7" />
            </svg>
            <span>Recurring transactions</span>
          </button>
        </nav>
      </aside>

      <!-- MAIN AREA -->
      <div class="main">
        <!-- TOP NAVIGATION -->
        <header class="topbar">
          <button
            class="icon-btn menu"
            id="menuBtn"
            type="button"
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <span class="crumb">
            Personal finance /
            <b id="crumb">Overview</b>
          </span>

          <div class="top-actions">
            <button class="secondary logout-btn" id="logoutBtn" type="button">
              Log out
            </button>

            <button
              class="icon-btn"
              id="themeBtn"
              type="button"
              aria-label="Toggle dark mode"
            >
              ☾
            </button>

            <span class="avatar">P</span>
          </div>
        </header>

        <!-- MAIN CONTENT -->
        <main class="content">
          <!-- Supabase status -->
          <div class="cloud-toolbar">
            <span
              id="cloudStatus"
              class="cloud-status"
              role="status"
              aria-live="polite"
            >
              Connecting...
            </span>

            <div class="export-controls">
              <select
                id="exportFormat"
                class="export-format"
                aria-label="Choose export format"
              >
                <option value="csv">CSV — Spreadsheet</option>
                <option value="pdf">PDF — Financial Report</option>
                <option value="json">JSON — Full Backup</option>
              </select>

              <button
                id="exportReportBtn"
                class="secondary backup-btn"
                type="button"
              >
                Export
              </button>
            </div>
          </div>

          <!-- Page heading -->
          <section class="heading">
            <div>
              <div class="eyebrow">YOUR FINANCIAL SPACE</div>

              <h1 id="pageTitle">Overview</h1>

              <p id="pageSubtitle">Make every rufiyaa count.</p>
            </div>

            <!-- Month and Add Entry -->
            <div class="heading-actions">
              <div class="month-label">
                <span class="bm-month-label-text">Month</span>

                <input
                  id="monthPicker"
                  type="month"
                  aria-label="Selected month"
                />
              </div>

              <button class="primary" id="addBtn" type="button">
                + Add entry
              </button>
            </div>
          </section>

          <!-- Dynamic application content -->
          <div id="app" aria-live="polite"></div>

          <footer>Penvoria · Personal Finance · MVR</footer>
        </main>
      </div>
    </div>

    <!-- =====================================
     MOBILE BOTTOM NAVIGATION
     ===================================== -->

    <nav class="mobile-bottom-nav" aria-label="Mobile navigation">
      <button
        class="mobile-nav-item"
        type="button"
        data-mobile-view="dashboard"
        aria-label="Overview"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
        <span>Overview</span>
      </button>

      <button
        class="mobile-nav-item"
        type="button"
        data-mobile-view="planning"
        aria-label="Planning"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4.5V3h6v1.5" />
          <path d="M9 10h6M9 14h6M9 18h4" />
        </svg>
        <span>Planning</span>
      </button>

      <button
        class="mobile-nav-item"
        type="button"
        data-mobile-view="spending"
        aria-label="Spending"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="6" width="18" height="15" rx="2" />
          <path d="M3 10h18M7 6V3h11" />
          <circle cx="16.5" cy="15.5" r="1" />
        </svg>
        <span>Spending</span>
      </button>

      <button class="mobile-nav-item" type="button" data-mobile-view="goals" aria-label="Savings goals">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><path d="M14.5 8.5H11a2.5 2.5 0 0 0 0 5h2a2.5 2.5 0 0 1 0 5H9.5M12 6.5v12"/>
        </svg>
        <span>Goals</span>
      </button>

      <button class="mobile-nav-item" type="button" id="mobileMoreButton"
        aria-label="More pages" aria-controls="mobileMoreMenu" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>
        </svg>
        <span>More</span>
      </button>
      <div id="mobileMoreMenu" class="mobile-more-menu" hidden aria-label="Additional pages">
        <button type="button" data-mobile-view="insights">Spending insights</button>
        <button type="button" data-mobile-view="history">Monthly history</button>
        <button type="button" data-mobile-view="recurring">Recurring transactions</button>
      </div>
    </nav>

    <!-- =====================================
       ENTRY MODAL
       ===================================== -->

    <div id="overlay" class="overlay hidden">
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
      >
        <div class="modal-head">
          <h2 id="modalTitle">New entry</h2>

          <button
            class="icon-btn"
            id="closeModal"
            type="button"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form id="entryForm">
          <div id="formFields"></div>

          <div class="modal-actions">
            <button class="secondary" type="button" id="cancelBtn">
              Cancel
            </button>

            <button class="primary" type="submit">Save entry</button>
          </div>
        </form>
      </div>
    </div>
  </body>
</html>
``````

### `manifest.webmanifest`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/manifest.webmanifest)

``````json
{
  "id": "/",
  "name": "Penvoria - Personal Finance",
  "short_name": "Penvoria",
  "description": "Plan your income, spending and savings.",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#f5f8f9",
  "theme_color": "#11796f",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    }
  ]
}
``````

### `mobile-more-nav.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/mobile-more-nav.js)

``````javascript
"use strict";
/* Accessible secondary mobile navigation for Penvoria's five-tab layout. */
(function mobileMoreNavigation() {
  const bar = document.querySelector(".mobile-bottom-nav");
  const trigger = document.getElementById("mobileMoreButton");
  const menu = document.getElementById("mobileMoreMenu");
  if (!bar || !trigger || !menu) return;

  const secondaryViews = new Set(["insights", "history", "recurring"]);
  function close() {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  }
  function sync() {
    const secondary = secondaryViews.has(view);
    trigger.classList.toggle("active", secondary);
    if (secondary) trigger.setAttribute("aria-current", "page");
    else trigger.removeAttribute("aria-current");
    menu.querySelectorAll("[data-mobile-view]").forEach(button => {
      const active = button.dataset.mobileView === view;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  trigger.addEventListener("click", () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    trigger.setAttribute("aria-expanded", String(opening));
    if (opening) menu.querySelector("button.active, button")?.focus();
  });

  menu.addEventListener("click", event => {
    if (event.target.closest("button[data-mobile-view]")) close();
  });
  document.addEventListener("pointerdown", event => {
    if (!bar.contains(event.target)) close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden) {
      close();
      trigger.focus();
    }
  });
  const previousRender = render;
  render = function (...args) {
    const result = previousRender(...args);
    close();
    sync();
    return result;
  };
  sync();
})();
``````

### `modal-scroll-lock.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/modal-scroll-lock.js)

``````javascript
"use strict";

/*
  Penvoria — iPhone entry-form scroll lock

  Locks the financial dashboard while an
  entry form is open, but keeps the form
  itself scrollable.
*/

(() => {
  const overlay = document.querySelector("#overlay");
  const modal = overlay?.querySelector(".modal");
  const main = document.querySelector(".main");

  if (!overlay || !modal || !main) return;

  const isStandaloneMobile = () =>
    window.matchMedia("(max-width: 700px) and (display-mode: standalone)")
      .matches;

  let locked = false;
  let savedMainScroll = 0;
  let savedWindowScroll = 0;
  let previousTouchY = null;
  let restoreTimer = null;

  function restorePosition(mainTop, windowTop) {
    if (locked) return;

    main.scrollTop = mainTop;

    if (Math.abs(window.scrollY - windowTop) > 1) {
      window.scrollTo(0, windowTop);
    }
  }

  function lockBackground() {
    if (locked || !isStandaloneMobile()) return;

    if (restoreTimer !== null) {
      clearTimeout(restoreTimer);
      restoreTimer = null;
    }

    savedMainScroll = main.scrollTop;
    savedWindowScroll = window.scrollY;

    locked = true;

    document.documentElement.classList.add("entry-scroll-locked");
  }

  function unlockBackground() {
    if (!locked) return;

    const mainTop = savedMainScroll;
    const windowTop = savedWindowScroll;

    locked = false;
    previousTouchY = null;

    document.documentElement.classList.remove("entry-scroll-locked");

    // Restore position immediately after closing.
    requestAnimationFrame(() => {
      restorePosition(mainTop, windowTop);
    });

    // iOS keyboard dismissal may finish later.
    restoreTimer = setTimeout(() => {
      restoreTimer = null;
      restorePosition(mainTop, windowTop);
    }, 400);
  }

  function syncModalState() {
    if (overlay.classList.contains("hidden")) {
      unlockBackground();
    } else {
      lockBackground();
    }
  }

  // Automatically detect form opening and closing.
  new MutationObserver(syncModalState).observe(overlay, {
    attributes: true,
    attributeFilter: ["class"],
  });

  // Capture the starting finger position.
  document.addEventListener(
    "touchstart",
    (event) => {
      if (!locked) return;

      previousTouchY = event.touches[0]?.clientY ?? null;
    },
    {
      passive: true,
      capture: true,
    },
  );

  // Block scrolling outside the form and stop
  // swipes at the form's scroll boundaries.
  document.addEventListener(
    "touchmove",
    (event) => {
      if (!locked || !event.cancelable) return;

      if (event.touches.length !== 1) return;

      const y = event.touches[0].clientY;
      const deltaY = previousTouchY === null ? 0 : y - previousTouchY;

      previousTouchY = y;

      // Touches outside the form must not scroll
      // the financial dashboard.
      if (!modal.contains(event.target)) {
        event.preventDefault();
        return;
      }

      const maxScroll = Math.max(0, modal.scrollHeight - modal.clientHeight);

      const atTop = modal.scrollTop <= 1;
      const atBottom = modal.scrollTop >= maxScroll - 1;

      // Allow normal scrolling inside the form,
      // but don't pass overflow gestures through
      // to the background.
      const cannotScroll =
        maxScroll <= 1 || (atTop && deltaY > 0) || (atBottom && deltaY < 0);

      if (cannotScroll) {
        event.preventDefault();
      }
    },
    {
      passive: false,
      capture: true,
    },
  );

  document.addEventListener(
    "touchend",
    () => {
      previousTouchY = null;
    },
    { passive: true },
  );

  document.addEventListener(
    "touchcancel",
    () => {
      previousTouchY = null;
    },
    { passive: true },
  );

  // Additional protection against scroll movement
  // while iOS is opening or closing the keyboard.
  main.addEventListener(
    "scroll",
    () => {
      if (locked && Math.abs(main.scrollTop - savedMainScroll) > 1) {
        main.scrollTop = savedMainScroll;
      }
    },
    { passive: true },
  );

  syncModalState();
})();
``````

### `month-delete-safety.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/month-delete-safety.js)

``````javascript
"use strict";

/*
 * Fail-closed safeguard for deleting monthly budgets that own savings goals.
 * Goals are stored inside the creation month's JSON. Removing that record
 * would orphan later linked transfers, including transfers to archived goals.
 */
(function monthDeleteSafety() {
  function inspect(months, key) {
    const records = months && typeof months === "object" ? months : {};
    const record = Object.prototype.hasOwnProperty.call(records, key) ? records[key] : null;
    const goals = Array.isArray(record?.goals) ? record.goals : [];
    const ids = new Set(goals.filter(g => g && typeof g.id === "string" && g.id).map(g => g.id));
    const linkedMonths = [];
    let linkedTransfers = 0;
    for (const [month, data] of Object.entries(records)) {
      if (month < key || !Array.isArray(data?.savings)) continue;
      let count = 0;
      for (const saving of data.savings) {
        if (saving && ids.has(saving.goalId)) count++;
      }
      if (count) {
        linkedMonths.push(month);
        linkedTransfers += count;
      }
    }
    return {
      allowed: goals.length === 0,
      goalCount: goals.length,
      linkedTransfers,
      linkedMonths,
    };
  }

  function requireSafe(months, key) {
    const result = inspect(months, key);
    if (!result.allowed) {
      throw new Error(
        "Deletion blocked: this month owns " + result.goalCount +
        " savings goal(s)" + (result.linkedTransfers
          ? " with " + result.linkedTransfers + " linked transfer(s)"
          : "") +
        ". Keep this month to preserve goal definitions and history. " +
        "Archiving a goal does not make its creation month safe to delete."
      );
    }
    return result;
  }

  const api = { inspect, requireSafe };
  if (typeof window !== "undefined") window.PenvoriaMonthDeleteSafety = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
``````

### `offline.html`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/offline.html)

``````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />

    <meta
      name="viewport"
      content="width=device-width,
             initial-scale=1,
             viewport-fit=cover"
    />

    <title>Penvoria — Offline</title>

    <meta name="theme-color" content="#11796f" />

    <style>
      :root {
        color-scheme: light dark;
        font-family:
          system-ui,
          -apple-system,
          sans-serif;
      }

      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        background: #f5f8f9;
        color: #1b3541;
        padding: 20px;
        box-sizing: border-box;
      }

      main {
        max-width: 430px;
        text-align: center;
        background: #ffffff;
        border-radius: 18px;
        padding: 28px;
        box-shadow: 0 10px 35px #0001;
      }

      h1 {
        margin-top: 0;
      }

      p {
        line-height: 1.55;
      }

      a {
        display: inline-block;
        background: #11796f;
        color: #ffffff;
        padding: 11px 20px;
        text-decoration: none;
        border-radius: 10px;
        margin-top: 8px;
      }

      @media (prefers-color-scheme: dark) {
        body {
          background: #101c25;
          color: #ebf5f6;
        }

        main {
          background: #192b36;
        }
      }
    </style>
  </head>

  <body>
    <main>
      <h1>Penvoria is offline</h1>

      <p>
        Reconnect to the internet to securely sign in and load your financial
        records.
      </p>

      <p>
        If you already have Penvoria open with unsynced changes, keep that tab
        open until it finishes syncing.
      </p>

      <a href="./">Try again</a>
    </main>
  </body>
</html>
``````

### `pwa.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/pwa.js)

``````javascript
"use strict";

/*
  Penvoria v1.1
  PWA update controls and offline status
*/

(() => {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  const style = document.createElement("style");

  style.textContent = `
    #pwaNotices {
      position: fixed;
      z-index: 10050;
      top: calc(env(safe-area-inset-top, 0px) + 10px);
      left: 12px;
      right: 12px;
      max-width: 660px;
      margin: auto;
      display: grid;
      gap: 8px;
      pointer-events: none;
    }

    #pwaNotices > div {
      pointer-events: auto;
      background: var(--panel, #fff);
      color: var(--text, #172b35);
      border: 1px solid var(--border, #cdd5db);
      border-radius: 12px;
      box-shadow: 0 10px 28px #0003;
      padding: 12px 14px;
      font-size: 13px;
    }

    #pwaNotices > div[hidden] {
      display: none !important;
    }

    .pwa-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 9px;
    }

    .pwa-actions button {
      min-height: 36px;
      padding: 7px 12px;
    }

    #pwaNoticeMessage {
      margin: 6px 0 0;
    }
  `;

  document.head.appendChild(style);

  const notices = document.createElement("div");

  notices.id = "pwaNotices";
  notices.setAttribute("aria-live", "polite");

  notices.innerHTML = `
    <div
      id="pwaOffline"
      role="status"
      hidden
    ></div>

    <div
      id="pwaUpdate"
      role="status"
      hidden
    >
      <strong>
        Penvoria update available
      </strong>

      <div class="pwa-actions">
        <button
          id="pwaApply"
          type="button"
          class="primary"
        >
          Update now
        </button>

        <button
          id="pwaLater"
          type="button"
          class="secondary"
        >
          Later
        </button>
      </div>

      <p
        id="pwaNoticeMessage"
        role="status"
      ></p>
    </div>
  `;

  document.body.appendChild(notices);

  const offlineBox = notices.querySelector("#pwaOffline");

  const updateBox = notices.querySelector("#pwaUpdate");

  const message = notices.querySelector("#pwaNoticeMessage");

  const applyButton = notices.querySelector("#pwaApply");

  let registration = null;
  let userApprovedUpdate = false;
  let reloading = false;

  /* ==========================================
     CONNECTION STATUS
     ========================================== */

  function showConnection() {
    if (navigator.onLine) {
      offlineBox.hidden = true;
      return;
    }

    const drafts = window.penvoriaCloud?.drafts || {};

    const count = Object.keys(drafts).length;

    offlineBox.textContent = count
      ? `Offline — ${count} month(s) awaiting sync. ` +
        "Keep this page open and reconnect."
      : "Offline — cloud access is unavailable. " + "Reconnect to continue.";

    offlineBox.hidden = false;
  }

  /* ==========================================
     NEW VERSION DETECTION
     ========================================== */

  function updateAvailable() {
    if (registration?.waiting && navigator.serviceWorker.controller) {
      updateBox.hidden = false;
    }
  }

  /* ==========================================
     FINANCIAL SAFETY CHECK
     ========================================== */

  function updateBlocker() {
    if (!navigator.onLine) {
      return "Reconnect before updating.";
    }

    const cloud = window.penvoriaCloud;

    if (document.body.classList.contains("auth-pending")) {
      return "Account loading is still in progress.";
    }

    if (!cloud) {
      return "Financial sync has not initialized.";
    }

    if (cloud.recoveryError) {
      return "Local recovery needs attention " + "before updating.";
    }

    if (cloud.conflicts?.size) {
      return "Resolve sync conflicts before updating.";
    }

    if (cloud.syncing || Object.keys(cloud.drafts || {}).length) {
      return (
        "Unsynced financial changes remain. " + "Wait for 'All changes saved'."
      );
    }

    if (cloud.user && !cloud.ready) {
      return "Wait until your account has loaded.";
    }

    const modal = document.getElementById("overlay");

    if (modal && !modal.classList.contains("hidden")) {
      return "Finish or close the entry form " + "before updating.";
    }

    const recurringEditor = document.getElementById("pr-form");

    if (recurringEditor && !recurringEditor.hidden) {
      return (
        "Finish or close the recurring " + "template form before updating."
      );
    }

    return null;
  }

  /* ==========================================
     APPLY NEW VERSION
     ========================================== */

  async function applyUpdate() {
    if (!registration?.waiting) return;

    applyButton.disabled = true;

    message.textContent = "Checking financial changes before updating...";

    try {
      const cloud = window.penvoriaCloud;

      if (
        cloud?.ready &&
        Object.keys(cloud.drafts || {}).length &&
        typeof flushCloudQueue === "function"
      ) {
        await flushCloudQueue();
      }

      if (cloud?.pending) {
        await cloud.pending;
      }

      const blocker = updateBlocker();

      if (blocker) {
        message.textContent = blocker;
        return;
      }

      if (!registration.waiting) {
        message.textContent =
          "The update is no longer waiting. " + "Reopen Penvoria to check.";

        return;
      }

      userApprovedUpdate = true;

      message.textContent = "Installing the update...";

      registration.waiting.postMessage({
        type: "PENVORIA_APPLY_UPDATE",
      });
    } catch (error) {
      message.textContent =
        "Update paused: " + (error.message || String(error));
    } finally {
      applyButton.disabled = false;
    }
  }

  notices
    .querySelector("#pwaApply")
    .addEventListener("click", () => void applyUpdate());

  notices.querySelector("#pwaLater").addEventListener("click", () => {
    updateBox.hidden = true;
  });

  /* ==========================================
     NETWORK EVENTS
     ========================================== */

  window.addEventListener("offline", showConnection);

  window.addEventListener("online", () => {
    showConnection();

    if (registration) {
      void registration.update().catch(console.warn);
    }
  });

  const cloudStatus = document.getElementById("cloudStatus");

  if (cloudStatus) {
    new MutationObserver(showConnection).observe(cloudStatus, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  showConnection();

  /* ==========================================
     RELOAD ONLY AFTER USER APPROVAL
     ========================================== */

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (userApprovedUpdate && !reloading) {
      reloading = true;
      window.location.reload();
    }
  });

  /* ==========================================
     REGISTER SERVICE WORKER
     ========================================== */

  async function start() {
    try {
      registration = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none",
      });

      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;

        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed") {
            updateAvailable();
          }
        });
      });

      updateAvailable();

      await registration.update();

      updateAvailable();
    } catch (error) {
      console.warn("Penvoria PWA updates unavailable:", error);
    }
  }

  // Check when returning to the app.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && registration && navigator.onLine) {
      void registration.update().then(updateAvailable).catch(console.warn);
    }
  });

  void start();
})();
``````

### `recurring-groups.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/recurring-groups.js)

``````javascript
"use strict";
/* Display-only classification; does not change recurring templates or payments. */
(() => {
  const DEFS = [
    {
      key: "bills", title: "Bills & Payments",
      description: "Monthly bill templates. Record actual payments in the schedule above.",
      empty: "No monthly bill templates yet."
    },
    {
      key: "income", title: "Expected Income",
      description: "Recurring planned income. Record received amounts separately in Planning.",
      empty: "No recurring income plans yet."
    },
    {
      key: "savings", title: "Planned Savings",
      description: "Recurring savings goals. Actual transfers are tracked separately in Planning.",
      empty: "No recurring savings plans yet."
    },
    {
      key: "allocations", title: "Other Allocations",
      description: "Recurring Needs budgets, including bills saved as Needs. Edit a template to Monthly bill (Needs plan) to track payments.",
      empty: "No recurring Needs allocations yet."
    }
  ];
  function groupKey(type) {
    if (type === "expenses") return "bills";
    if (type === "income") return "income";
    if (type === "savings") return "savings";
    return "allocations";
  }
  function groupRecurringTemplates(templates) {
    const groups = DEFS.map(def => ({ ...def, items: [] }));
    const lookup = Object.fromEntries(groups.map(group => [group.key, group]));
    for (const template of Array.isArray(templates) ? templates : []) {
      if (!template || typeof template !== "object") continue;
      lookup[groupKey(template.entry_type)].items.push(template);
    }
    return groups;
  }
  const api = { groupKey, groupRecurringTemplates };
  if (typeof window !== "undefined") window.PenvoriaRecurringGroups = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
``````

### `recurring.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/recurring.css)

``````css
/* Penvoria v1.1 — recurring transaction review */
.pr-shortcut {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}
.pr-shortcut h2 { margin-bottom: 4px; }
.pr-panel .panel-head { flex-wrap: wrap; gap: 12px; }
.pr-list { display: grid; gap: 12px; margin: 18px 0; }
.pr-item {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--panel);
}
.pr-item-top { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; }
.pr-item-top strong { display: block; margin-bottom: 4px; }
.pr-item-top p { color: var(--muted); margin: 0 0 4px; }
.pr-item-top small { color: var(--text); }
.pr-status {
  padding: 5px 9px;
  border-radius: 999px;
  background: var(--bg);
  color: var(--muted);
  font-size: 12px;
  text-align: center;
  flex-shrink: 0;
}
.pr-status.pr-ready { background: var(--accent2); color: var(--accent); }
.pr-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 13px; }
.pr-actions button { min-height: 38px; }
.pr-editor {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg);
  padding: 18px;
  margin-top: 16px;
}
.pr-editor h3 { margin-bottom: 12px; }
.pr-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.pr-fields label { display: grid; gap: 5px; color: var(--text); font-weight: 600; }
.pr-fields input, .pr-fields select {
  width: 100%;
  min-width: 0;
  min-height: 42px;
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 10px;
  background: var(--panel);
  color: var(--text);
  font-size: 16px;
}
.pr-note { color: var(--muted); font-size: 13px; margin: 12px 0; }
.pr-error {
  margin: 12px 0;
  padding: 11px 12px;
  border: 1px solid var(--danger);
  border-radius: 9px;
  color: var(--danger);
}
@media (max-width: 700px) {
  .pr-fields { grid-template-columns: minmax(0, 1fr); }
  .pr-item-top { flex-direction: column; }
  .pr-status { align-self: flex-start; }
  .pr-actions { width: 100%; }
  .pr-actions button { flex: 1 1 auto; }
}


/* Penvoria v1.4 — read-only bill schedule */
.ub-panel { margin: 0 0 18px; }
.ub-head { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; align-items: flex-start; }
.ub-head h2 { margin-bottom: 4px; }
.ub-list { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 8px; }
.ub-item { display: flex; justify-content: space-between; gap: 16px; align-items: center; border: 1px solid var(--border); border-radius: 10px; padding: 12px; }
.ub-item-text, .ub-item-meta { display: grid; gap: 5px; }
.ub-item-text strong, .ub-item-meta strong { overflow-wrap: anywhere; }
.ub-item-text small { color: var(--muted); }
.ub-item-meta { text-align: right; justify-items: end; }
.ub-status { font-size: 12px; color: var(--muted); }
.ub-status[data-timing="due-today"] { color: var(--accent); font-weight: 700; }
.ub-empty { margin: 14px 0 0; color: var(--muted); }
.ub-disclaimer { margin-bottom: 0; }
@media (max-width: 700px) {
  .ub-head .secondary { width: 100%; }
  .ub-item { align-items: flex-start; }
  .ub-item-meta { min-width: 105px; }
}


/* v1.4 Phase 2 — explicit linked payment controls */
.ub-item--full { display: block; }
.ub-item-main { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; }
.ub-item-text small { display: block; }
.ub-controls { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.ub-controls button { min-height: 38px; }
.ub-status[data-timing="paid"], .ub-status[data-timing="partial"] { color: var(--accent); font-weight: 700; }
.ub-status[data-timing="overdue"] { color: var(--danger); font-weight: 700; }
.ub-payment-list { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 6px; }
.ub-payment-list li { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding-top: 8px; border-top: 1px solid var(--border); }
.ub-payment-list li span { font-size: 13px; overflow-wrap: anywhere; }
.ub-linker { margin-top: 12px; padding: 12px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); }
.ub-linker p { color: var(--muted); font-size: 13px; margin: 0 0 12px; }
.ub-linker label { display: block; margin: 0 0 6px; font-weight: 600; }
.ub-linker select { width: 100%; padding: 9px; min-height: 42px; font-size: 16px; background: var(--panel); color: var(--text); border: 1px solid var(--border); border-radius: 9px; }
@media (max-width: 700px) {
  .ub-controls button { flex: 1 1 auto; }
  .ub-payment-list li { align-items: flex-start; }
  .ub-payment-list li button { flex: 0 0 auto; }
}


/* v1.4 — grouped recurring template management */
.pr-groups { display: grid; gap: 20px; margin-top: 18px; }
.pr-group { min-width: 0; }
.pr-group-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-bottom: 10px; }
.pr-group-heading h3 { margin: 0 0 5px; font-size: 17px; }
.pr-group-heading .panel-sub { margin: 0; max-width: 650px; line-height: 1.5; }
.pr-group-count { flex-shrink: 0; font-size: 12px; color: var(--muted); padding: 5px 9px; border: 1px solid var(--border); border-radius: 999px; }
.pr-group .pr-list { margin: 0; }
.pr-group-empty { border: 1px dashed var(--border); border-radius: 11px; padding: 14px 16px; color: var(--muted); font-size: 13px; margin: 0; }
@media (max-width: 700px) {
  .pr-groups { gap: 22px; }
  .pr-group-heading { flex-direction: column; gap: 7px; }
  .pr-group-count { align-self: flex-start; }
}
``````

### `recurring.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/recurring.js)

``````javascript
"use strict";

/*
  Penvoria v1.1 — Recurring Transactions

  Recurring bills create monthly Needs allocations.
  Actual payments are recorded separately in Spending.
  Nothing is added automatically.
*/

(() => {
  const root = document.getElementById("app");

  const types = ["income", "needs", "savings", "expenses"];

  const labels = {
    income: "Planned income",
    needs: "Needs allocation",
    savings: "Planned savings",
    expenses: "Monthly bill (Needs plan)",
  };

  let templates = [];
  let loaded = false;
  let errorText = "";
  let busy = false;
  let selectedId = "closed";
  let linkingId = null;
  let ownerId = null;
  let generation = 0;
  let recurringRefreshRunning = false;
  let lastRecurringCheckAt = 0;

  const hasAccess = () =>
    window.penvoriaCloud?.ready && window.penvoriaCloud?.user?.id === ownerId;

  function reset() {
    generation++;
    ownerId = null;
    templates = [];
    loaded = false;
    errorText = "";
    busy = false;
    selectedId = "closed";
    linkingId = null;

    if (view === "recurring") {
      view = "dashboard";
    }
  }

  function setError(message) {
    errorText = message || "Unexpected recurring-template error.";

    const alert = root.querySelector("#pr-error");

    if (view === "recurring" && alert) {
      alert.textContent = errorText;
      alert.hidden = false;
    } else if (view === "recurring" && hasAccess()) {
      render();
    }
  }

  function clientTable() {
    return window.penvoriaCloud.client.from("recurring_templates");
  }

  async function loadForUser(userId) {
    const token = ++generation;

    ownerId = userId;
    templates = [];
    loaded = false;
    errorText = "";

    if (view === "recurring") {
      render();
    }

    try {
      const { data: rows, error } = await clientTable()
        .select(
          "id,user_id,entry_type,title," +
            "category,custom_category,amount," +
            "day_of_month,start_month,active",
        )
        .eq("user_id", userId)
        .order("created_at", {
          ascending: true,
        });

      if (error) throw error;

      if (token !== generation || !hasAccess()) {
        return;
      }

      templates = rows || [];
      loaded = true;
    } catch (error) {
      if (token !== generation) return;

      loaded = false;

      errorText = "Unable to load recurring templates: " + error.message;

      console.error("Penvoria recurring load error:", error);
    }

    if ((view === "recurring" || view === "dashboard") && hasAccess()) {
      render();
    }
  }

  const safe = (value) => escapeHtml(value == null ? "" : value);

  function monthDate(monthKey, dayNumber) {
    const year = Number(monthKey.slice(0, 4));
    const m = Number(monthKey.slice(5, 7));

    const last = new Date(year, m, 0).getDate();

    const day = Math.min(Math.max(1, Number(dayNumber)), last);

    return monthKey + "-" + String(day).padStart(2, "0");
  }

  function categoryRecord(template) {
    return {
      category: template.category,

      customCategory: template.custom_category || template.customCategory || "",

      title: template.title,
    };
  }

  function sameCategory(a, b) {
    return (
      categoryName(a, "needs") === categoryName(categoryRecord(b), "needs")
    );
  }

  /*
    A recurring bill is a planned allocation,
    not an automatically recorded expense.
  */
  function targetTypeFor(template) {
    return template.entry_type === "expenses" ? "needs" : template.entry_type;
  }

  function duplicateReason(template) {
    const targetType = targetTypeFor(template);

    const list = data()[targetType] || [];

    // Includes recurring items from older versions.
    const alreadyAdded = types.some((type) =>
      (data()[type] || []).some(
        (item) => item.recurringTemplateId === template.id,
      ),
    );

    if (alreadyAdded) {
      return "Already added this month";
    }

    /*
      Prevent duplicate category allocations,
      including categories copied from last month.
    */
    if (
      targetType === "needs" &&
      list.some((item) => sameCategory(item, template))
    ) {
      return "Category already allocated";
    }

    /*
      Avoid duplicate planned income/savings
      with matching descriptions.
    */
    if (
      ["income", "savings"].includes(targetType) &&
      list.some(
        (item) =>
          String(item.title || "")
            .trim()
            .toLowerCase() ===
          String(template.title || "")
            .trim()
            .toLowerCase(),
      )
    ) {
      return "Matching plan already exists";
    }

    return "";
  }

  function statusOf(template) {
    const startingMonth = String(template.start_month).slice(0, 7);

    if (month < startingMonth) {
      return "Not started";
    }

    const duplicate = duplicateReason(template);

    if (duplicate) {
      return duplicate;
    }

    if (!template.active) {
      return "Paused";
    }

    return "Ready for review";
  }

  function currentTemplate() {
    return templates.find((template) => template.id === selectedId) || null;
  }

  function categoriesHTML(selected = "Other / Custom") {
    return CATEGORIES.map(
      (category) => `
      <option
        value="${safe(category)}"
        ${category === selected ? "selected" : ""}
      >
        ${safe(category)}
      </option>
    `,
    ).join("");
  }

  function editorHTML() {
    const template = currentTemplate();

    return `
      <form
        id="pr-form"
        class="pr-editor"
        ${selectedId === "closed" ? "hidden" : ""}
      >
        <h3>
          ${template ? "Edit recurring template" : "New recurring template"}
        </h3>

        <div class="pr-fields">
          <label>
            Transaction type

            <select
              name="entry_type"
              id="pr-type"
              required
            >
              ${types
                .map(
                  (type) => `
                <option
                  value="${type}"
                  ${
                    type === (template?.entry_type || "expenses")
                      ? "selected"
                      : ""
                  }
                >
                  ${safe(labels[type])}
                </option>
              `,
                )
                .join("")}
            </select>
          </label>

          <label>
            Description

            <input
              name="title"
              maxlength="80"
              required
              value="${safe(template?.title || "")}"
              placeholder="e.g. Internet bill"
            >
          </label>

          <label>
            Amount (MVR)

            <input
              name="amount"
              type="number"
              inputmode="decimal"
              min="0.01"
              step="0.01"
              required
              value="${safe(template?.amount ?? "")}"
            >
          </label>

          <label>
            Day of month

            <input
              name="day_of_month"
              type="number"
              min="1"
              max="31"
              required
              value="${safe(template?.day_of_month || 1)}"
            >
          </label>

          <label>
            Starting month

            <input
              name="start_month"
              type="month"
              required
              value="${safe(
                String(template?.start_month || month).slice(0, 7),
              )}"
            >
          </label>

          <label
            id="pr-category-field"
            class="pr-category-field"
          >
            Category

            <select
              name="category"
              id="pr-category"
            >
              ${categoriesHTML(template?.category)}
            </select>
          </label>

          <label
            id="pr-custom-field"
            class="pr-custom-field"
          >
            Custom category

            <input
              name="custom_category"
              maxlength="60"
              value="${safe(template?.custom_category || "")}"
              placeholder="Category name"
            >
          </label>
        </div>

        <p class="pr-note">
          Recurring bills are planned under Needs,
          not recorded as paid. Add the actual
          expense in Spending when you pay it.

          Income and savings start with zero
          received/transferred.
        </p>

        <div class="pr-actions">
          <button
            class="primary"
            type="submit"
            ${busy ? "disabled" : ""}
          >
            ${template ? "Save changes" : "Save template"}
          </button>

          <button
            type="button"
            class="secondary"
            data-pr-close
          >
            Cancel
          </button>
        </div>
      </form>
    `;
  }

  function rowHTML(template) {
    const status = statusOf(template);

    const ready = status === "Ready for review";

    const when = monthDate(month, template.day_of_month);

    const category = ["needs", "expenses"].includes(template.entry_type)
      ? ` · ${safe(
          categoryName(categoryRecord(template), template.entry_type),
        )}`
      : "";

    const buttonLabel = ["needs", "expenses"].includes(template.entry_type)
      ? "Add to Planning"
      : "Add plan";

    return `
      <article class="pr-item">
        <div class="pr-item-top">
          <div>
            <strong>
              ${safe(template.title)}
            </strong>

            <p>
              ${safe(labels[template.entry_type])}
              ${category}
            </p>

            <small>
              ${safe(when)} · ${money(template.amount)}
            </small>
          </div>

          <span
            class="pr-status ${ready ? "pr-ready" : ""}"
          >
            ${safe(status)}
          </span>
        </div>

        <div class="pr-actions">
          <button
            class="primary"
            data-pr-post="${safe(template.id)}"
            ${ready && !busy ? "" : "disabled"}
            type="button"
          >
            ${buttonLabel}
          </button>

          <button
            class="secondary"
            data-pr-edit="${safe(template.id)}"
            ${busy ? "disabled" : ""}
            type="button"
          >
            Edit
          </button>

          <button
            class="secondary"
            data-pr-toggle="${safe(template.id)}"
            ${busy ? "disabled" : ""}
            type="button"
          >
            ${template.active ? "Pause" : "Resume"}
          </button>

          <button
            class="mini-btn danger"
            data-pr-delete="${safe(template.id)}"
            ${busy ? "disabled" : ""}
            type="button"
          >
            Delete
          </button>
        </div>
      </article>
    `;
  }

  function upcomingBillsHTML(compact) {
  if (!loaded || !hasAccess() || !window.PenvoriaUpcomingBills) return "";
  const helper = window.PenvoriaUpcomingBills;
  const schedule = helper.getSchedule(templates, month, helper.localToday(), data().expenses);
  const todayKey = helper.localToday();
  const showAlerts = compact && month === todayKey.slice(0, 7) &&
    !!window.PenvoriaBillsCalendar;
  const cal = window.PenvoriaBillsCalendar;
  const upcomingMonth = showAlerts ? cal.shiftMonth(month, 1) : null;
  // Access already-loaded monthly data without creating any new financial records.
  const upcomingExpenses = upcomingMonth ? state.months?.[upcomingMonth]?.expenses || [] : [];
  const nextSchedule = upcomingMonth ?
    helper.getSchedule(templates, upcomingMonth, todayKey, upcomingExpenses) : null;
  const overview = showAlerts ?
    cal.overviewReminders(schedule.bills, nextSchedule?.bills || [], todayKey, 3) : null;
  const visible = compact ? (overview?.current || schedule.bills.slice(0, 3)) : schedule.bills;
  const extra = schedule.count - visible.length;
  const alertById = new Map((overview?.alerts || []).map(bill =>
    [bill.id + "|" + bill.dueDate, bill]));
  const alertText = bill => {
    const reminder = alertById.get(bill.id + "|" + bill.dueDate);
    if (!reminder) return "";
    if (reminder.daysUntil < 0) {
      const days = Math.abs(reminder.daysUntil);
      return "Overdue by " + days + " day" + (days === 1 ? "" : "s");
    }
    if (reminder.daysUntil === 0) return "Due today";
    if (reminder.daysUntil === 1) return "Due tomorrow";
    return "Due in " + reminder.daysUntil + " days";
  };
  function linkEditor(bill) {
    if (compact || linkingId !== bill.id) return "";
    const eligible = data().expenses.filter(x =>
      x && x.id && !x.recurringTemplateId && String(x.date||"").startsWith(month+"-") &&
      Number.isFinite(Number(x.amount)) && Number(x.amount)>0
    );
    return `
      <div class="ub-linker">
        <p>Select an expense already saved under Spending. This does not add another expense.</p>
        ${eligible.length ? `
          <label for="ub-link-expense">Existing expense</label>
          <select id="ub-link-expense">
            ${eligible.map(x=>`<option value="${safe(x.id)}">${safe(x.date)} · ${safe(x.title)} · ${money(x.amount)}</option>`).join("")}
          </select>
          <div class="ub-controls">
            <button class="primary" type="button" data-bill-link-save="${safe(bill.id)}">Link expense</button>
            <button class="secondary" type="button" data-bill-link-cancel>Cancel</button>
          </div>
        ` : `
          <p>No available unlinked expenses in this month. You can record a payment instead.</p>
          <button class="secondary" type="button" data-bill-link-cancel>Close</button>
        `}
      </div>
    `;
  }
  function itemHTML(bill) {
    const label = bill.status==="paid" ? "Paid" :
      bill.status==="partial" ? (bill.timing==="date-passed" ? "Partial · past due" : "Partially paid") :
      bill.status==="overdue" ? "Overdue" :
      bill.status==="due-today" ? "Due today" : "Upcoming";
    const payments = compact ? [] : helper.linkedPayments(data().expenses,bill.id,month);
    const dueNote = compact && showAlerts ? alertText(bill) : "";
    return `
      <li class="ub-item ${compact ? "" : "ub-item--full"}">
        <div class="ub-item-main">
          <div class="ub-item-text">
            <strong>${safe(bill.title)}</strong>
            <small>Due <time datetime="${safe(bill.dueDate)}">${safe(bill.dueDate)}</time></small>
            ${dueNote ? `<small class="ub-alert-note">${safe(dueNote)}</small>` : ""}
            <small>${money(bill.recorded)} recorded · ${money(bill.remaining)} remaining</small>
          </div>
          <div class="ub-item-meta">
            <strong>${money(bill.amount)}</strong>
            <span class="ub-status" data-timing="${safe(bill.status)}">${safe(label)}</span>
          </div>
        </div>
        ${compact ? "" : `
          <div class="ub-controls">
            ${bill.status === "paid" ? "" : `
              <button class="primary" type="button" data-bill-record="${safe(bill.id)}">Record payment</button>
              <button class="secondary" type="button" data-bill-link-open="${safe(bill.id)}">Link existing expense</button>
            `}
          </div>
          ${payments.length ? `
            <ul class="ub-payment-list">
              ${payments.map(x=>`
                <li><span>${safe(x.title)} · ${money(x.amount)} · ${safe(x.date)}</span>
                  <button class="mini-btn" type="button" data-bill-unlink="${safe(bill.id)}"
                    data-expense-id="${safe(x.id)}">Unlink</button>
                </li>`).join("")}
            </ul>
          ` : ""}
          ${linkEditor(bill)}
        `}
      </li>
    `;
  }
  return `
    <section class="panel ub-panel" aria-label="Upcoming bills schedule">
      <div class="ub-head">
        <div>
          <h2>Upcoming bills & payments</h2>
          <p class="panel-sub">${schedule.count} bill(s) for ${safe(monthLabel(month))}
            · ${money(schedule.total)} planned · ${money(schedule.recorded)} recorded
            · ${money(schedule.remaining)} remaining</p>
          ${overview?.alerts.length ? `<p class="ub-attention" role="status">
            ${overview.alerts.length} bill(s) overdue or due within 7 days
          </p>` : ""}
        </div>
        ${compact ? '<button class="secondary" type="button" data-pr-open>View recurring bills</button>' : ""}
      </div>
      ${schedule.count ? `<ul class="ub-list">${visible.map(itemHTML).join("")}</ul>` :
        '<p class="ub-empty">No active recurring bills scheduled for this month.</p>'}
      ${extra > 0 ? `<p class="pr-note">+ ${extra} more bill(s) on Recurring.</p>` : ""}
      ${overview?.nextMonth.length ? `
        <div class="ub-next-month">
          <h3>Due soon next month</h3>
          <ul class="ub-list">${overview.nextMonth.map(itemHTML).join("")}</ul>
        </div>
      ` : ""}
      <p class="pr-note ub-disclaimer">
        Only linked Spending expenses count as payments.
        Record payment creates an expense only after you save its form.
        Link and Unlink never change expense amounts. Check cloud sync before switching devices.
      </p>
    </section>
  `;
}

  function groupedTemplatesHTML() {
  const groups = window.PenvoriaRecurringGroups?.groupRecurringTemplates(templates);
  if (!groups) return "";
  return [
    '<div class="pr-groups" aria-label="Recurring template groups">',
    ...groups.map((group) => `
      <section class="pr-group" aria-labelledby="pr-group-${safe(group.key)}">
        <div class="pr-group-heading">
          <div>
            <h3 id="pr-group-${safe(group.key)}">${safe(group.title)}</h3>
            <p class="panel-sub">${safe(group.description)}</p>
          </div>
          <span class="pr-group-count">${group.items.length}
            ${group.items.length === 1 ? "template" : "templates"}</span>
        </div>
        ${group.items.length
          ? `<div class="pr-list">${group.items.map(rowHTML).join("")}</div>`
          : `<p class="pr-group-empty">${safe(group.empty)}</p>`}
      </section>
    `),
    '</div>',
  ].join("");
}

  function recurringHTML() {
    if (!hasAccess()) {
      return `
        <section class="panel">
          <h2>Recurring transactions</h2>

          <p class="panel-sub">
            Sign in to manage your recurring templates.
          </p>
        </section>
      `;
    }

    return `
      <section class="panel pr-panel">
        <div class="panel-head">
          <div>
            <h2>Recurring transactions</h2>

            <p class="panel-sub">
              Review templates for
              ${safe(monthLabel(month))}.

              Nothing is recorded automatically.
            </p>
          </div>

          <div class="pr-actions">
            <button
              type="button"
              class="secondary"
              data-pr-refresh
              ${busy ? "disabled" : ""}
            >
              Refresh
            </button>

            <button
              type="button"
              class="primary"
              data-pr-new
              ${busy ? "disabled" : ""}
            >
              + New template
            </button>
          </div>
        </div>

        ${upcomingBillsHTML(false)}

        <p
          id="pr-error"
          class="pr-error"
          role="alert"
          ${errorText ? "" : "hidden"}
        >
          ${safe(errorText)}
        </p>

        ${
          loaded
            ? `
              <p class="pr-note">
                ${templates.length} saved template(s)
                · Showing selected month:
                ${safe(monthLabel(month))}
              </p>
            `
            : errorText
              ? ""
              : `
                <p class="pr-note">
                  Loading templates…
                </p>
              `
        }

        ${loaded ? groupedTemplatesHTML() : ""}

        ${loaded && selectedId !== "closed" ? editorHTML() : ""}
      </section>
    `;
  }

  /*
    Preserve the rendering features installed
    by app.js and features.js.
  */
  const previousRender = render;

  viewNames.recurring = "Recurring transactions";

  render = function (...args) {
    const result = previousRender(...args);

    if (view === "recurring") {
      root.innerHTML = recurringHTML();

      const typeField = root.querySelector("#pr-type");

      if (typeField) {
        updateFields();
      }
    } else if (view === "dashboard" && hasAccess()) {
      root.insertAdjacentHTML("afterbegin", upcomingBillsHTML(true));
    } else if (view === "planning") {
      root.insertAdjacentHTML(
        "afterbegin",
        `
          <section class="panel pr-shortcut">
            <div>
              <h2>Recurring transactions</h2>

              <p class="panel-sub">
                Review monthly bills and allocations.
                Record actual payments later in Spending.
              </p>
            </div>

            <button
              type="button"
              class="secondary"
              data-pr-open
            >
              Review recurring transactions
            </button>
          </section>
        `,
      );
    }

    return result;
  };

  function updateFields() {
    const form = root.querySelector("#pr-form");

    if (!form) return;

    const entryType = form.elements.namedItem("entry_type").value;

    const usesCategory = ["needs", "expenses"].includes(entryType);

    const categoryRow = form.querySelector("#pr-category-field");

    categoryRow.hidden = !usesCategory;

    const isCustom =
      form.elements.namedItem("category").value === "Other / Custom";

    const customRow = form.querySelector("#pr-custom-field");

    customRow.hidden = !usesCategory || !isCustom;

    form.elements.namedItem("custom_category").required =
      usesCategory && isCustom;
  }

  async function refresh() {
    if (!hasAccess() || busy) return;

    await loadForUser(ownerId);
  }

  async function saveTemplate(form) {
    if (!hasAccess() || busy || !navigator.onLine) {
      setError(
        "An internet connection is required " + "to save recurring templates.",
      );
      return;
    }

    const fields = new FormData(form);

    const entryType = String(fields.get("entry_type") || "");

    const title = String(fields.get("title") || "").trim();

    const amountText = String(fields.get("amount") || "").trim();

    const amount = Number(amountText);

    const day = Number(fields.get("day_of_month"));

    const start = String(fields.get("start_month") || "");

    const category = String(fields.get("category") || "Other / Custom");

    const custom = String(fields.get("custom_category") || "").trim();

    const valid =
      types.includes(entryType) &&
      title.length > 0 &&
      title.length <= 80 &&
      Number.isFinite(amount) &&
      amount >= 0.01 &&
      amount <= 999999999999.99 &&
      /^\d+(?:\.\d{1,2})?$/.test(amountText) &&
      Number.isInteger(day) &&
      day >= 1 &&
      day <= 31 &&
      /^\d{4}-(0[1-9]|1[0-2])$/.test(start) &&
      (!["needs", "expenses"].includes(entryType) ||
        (CATEGORIES.includes(category) &&
          (category !== "Other / Custom" || custom.length > 0)));

    if (!valid) {
      setError(
        "Check the type, amount, category, " + "day and starting month.",
      );
      return;
    }

    const old = currentTemplate();

    const row = {
      entry_type: entryType,

      title,

      amount: Math.round(amount * 100) / 100,

      day_of_month: day,

      start_month: start + "-01",

      category: ["needs", "expenses"].includes(entryType)
        ? category
        : "Other / Custom",

      custom_category:
        ["needs", "expenses"].includes(entryType) &&
        category === "Other / Custom"
          ? custom
          : null,
    };

    const userId = ownerId;
    const token = generation;

    busy = true;
    let saved = false;

    try {
      let result;

      if (old) {
        result = await clientTable()
          .update(row)
          .eq("user_id", userId)
          .eq("id", old.id)
          .select()
          .single();
      } else {
        result = await clientTable()
          .insert({
            ...row,
            user_id: userId,
          })
          .select()
          .single();
      }

      if (result.error) {
        throw result.error;
      }

      if (token !== generation || !hasAccess()) {
        return;
      }

      const item = result.data;

      const index = templates.findIndex((template) => template.id === item.id);

      if (index >= 0) {
        templates[index] = item;
      } else {
        templates.push(item);
      }

      selectedId = "closed";
      errorText = "";
      saved = true;
    } catch (error) {
      if (token === generation) {
        setError("Could not save template: " + error.message);
      }
    } finally {
      if (token === generation) {
        busy = false;

        if (saved && view === "recurring") {
          render();
        } else {
          root
            .querySelector('#pr-form button[type="submit"]')
            ?.removeAttribute("disabled");
        }
      }
    }
  }

  async function modifyTemplate(id, operation) {
    if (!hasAccess() || busy || !navigator.onLine) {
      setError("Connect to the internet " + "before changing templates.");
      return;
    }

    const template = templates.find((item) => item.id === id);

    if (!template) return;

    if (
      operation === "delete" &&
      !confirm(
        `Delete recurring template “${template.title}”? ` +
          "Existing recorded entries will be kept.",
      )
    ) {
      return;
    }

    const token = generation;
    const userId = ownerId;

    busy = true;

    try {
      const result =
        operation === "delete"
          ? await clientTable()
              .delete()
              .eq("user_id", userId)
              .eq("id", id)
              .select("id")
          : await clientTable()
              .update({
                active: !template.active,
              })
              .eq("user_id", userId)
              .eq("id", id)
              .select()
              .single();

      if (result.error) {
        throw result.error;
      }

      if (token !== generation || !hasAccess()) {
        return;
      }

      if (operation === "delete") {
        if (!result.data?.length) {
          throw new Error("Template was not found.");
        }

        templates = templates.filter((item) => item.id !== id);
      } else {
        templates = templates.map((item) =>
          item.id === id ? result.data : item,
        );
      }

      selectedId = "closed";
      errorText = "";
    } catch (error) {
      if (token === generation) {
        errorText = "Could not change template: " + error.message;
      }
    } finally {
      if (token === generation) {
        busy = false;

        if (view === "recurring") {
          render();
        }
      }
    }
  }

  /*
    Confirming an expense-type recurring template
    creates a Needs allocation, not a payment.
  */
  function postTemplate(id) {
    if (!hasAccess() || !loaded || busy) {
      return;
    }

    const template = templates.find((item) => item.id === id);

    if (!template || statusOf(template) !== "Ready for review") {
      return;
    }

    const targetMonth = month;

    const targetType = targetTypeFor(template);

    const dueDate = monthDate(targetMonth, template.day_of_month);

    const isBill = template.entry_type === "expenses";

    const action = isBill
      ? "Plan recurring bill"
      : "Add planned " + labels[template.entry_type].toLowerCase();

    const details = isBill
      ? "This creates a Needs allocation only. " +
        "Record the payment separately " +
        "in Spending when paid."
      : "This creates a planned entry, " + "not an actual payment.";

    const approved = confirm(
      `${action} “${template.title}” ` +
        `for ${monthLabel(targetMonth)}?\n\n` +
        `Amount: ${money(template.amount)}\n` +
        `Scheduled: ${dueDate}\n\n` +
        details,
    );

    if (!approved) return;

    // Recheck after confirmation.
    if (
      !hasAccess() ||
      month !== targetMonth ||
      statusOf(template) !== "Ready for review"
    ) {
      return;
    }

    const record = {
      id: makeId(),

      recurringTemplateId: template.id,

      amount: Number(template.amount),

      title: template.title,
    };

    if (targetType === "needs") {
      record.category = template.category;

      if (template.category === "Other / Custom") {
        record.customCategory = template.custom_category;
      }

      record.title = categoryName(record, "needs");

      if (isBill) {
        record.recurringBillName = template.title;

        record.recurringDueDate = dueDate;
      }
    } else {
      record.date = dueDate;
    }

    if (targetType === "income") {
      record.received = 0;
    }

    if (targetType === "savings") {
      record.transferred = 0;
    }

    /*
      Only add the planned allocation.

      Actual spending is recorded later by
      the user through the Spending page.
    */
    data()[targetType].push(record);

    save();
    render();
  }

  function canTrackPayment() {
  const c = window.penvoriaCloud;
  return !!(loaded && hasAccess() && !busy && navigator.onLine &&
    !c.recoveryError && !c.conflicts?.size && !c.drafts?.[month]);
}

  function paymentBill(id) {
  if (!canTrackPayment()) return null;
  const api=window.PenvoriaUpcomingBills;
  if (!api) return null;
  return api.getSchedule(templates,month,api.localToday(),data().expenses)
    .bills.find(b=>b.id===id) || null;
}

  function canRecordPayment(id) {
  const b=paymentBill(id);
  return !!(b && b.status!=="paid");
}

  function paymentBlocked() {
  setError("Wait for 'All changes saved' and a working connection, or resolve any sync conflict, before tracking bill payments.");
}

  function recordBillPayment(id) {
  const b=paymentBill(id);
  if (!b || b.status==="paid") {paymentBlocked();return;}
  const t=templates.find(x=>x.id===id);
  if (!t) return;
  const today=window.PenvoriaUpcomingBills.localToday();
  const date=today.startsWith(month+"-")?today:b.dueDate;
  linkingId=null;
  openModal("expenses",null,{bill:{
    id:t.id,title:t.title,category:t.category,customCategory:t.custom_category||"",
    amount:b.remaining,date
  }});
}

  function beginLink(id) {
  if (!canRecordPayment(id)) {paymentBlocked();return;}
  linkingId=id;
  selectedId="closed";
  render();
}

  function linkExistingExpense(id) {
  const b=paymentBill(id);
  if (!b || b.status==="paid" || linkingId!==id) {paymentBlocked();return;}
  const picked=root.querySelector("#ub-link-expense")?.value;
  const expense=data().expenses.find(x=>x.id===picked);
  if (!expense || expense.recurringTemplateId || !String(expense.date||"").startsWith(month+"-") ||
      !Number.isFinite(Number(expense.amount)) || Number(expense.amount)<=0) return;
  if (!confirm(`Link recorded expense "${expense.title}" (${money(expense.amount)}) to "${b.title}"?\n\nNo expense will be created or modified in amount.`)) return;
  if (!canRecordPayment(id) || expense.recurringTemplateId) {paymentBlocked();return;}
  expense.recurringTemplateId=id;
  linkingId=null;
  errorText="";
  save();
  render();
}

  function unlinkExpense(billId,expenseId) {
  if (!canTrackPayment()) {paymentBlocked();return;}
  const expense=data().expenses.find(x=>x.id===expenseId && x.recurringTemplateId===billId);
  if (!expense) return;
  if (!confirm(`Unlink "${expense.title}" from this bill?\n\nThe expense stays in Spending with the same amount.`)) return;
  if (!canTrackPayment() || expense.recurringTemplateId!==billId) {paymentBlocked();return;}
  delete expense.recurringTemplateId;
  linkingId=null;
  errorText="";
  save();
  render();
}

  root.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.hasAttribute("data-pr-open")) {
      view = "recurring";
      selectedId = "closed";
      render();
      return;
    }

    if (view !== "recurring") return;

    if (button.dataset.billRecord) {
      recordBillPayment(button.dataset.billRecord);
      return;
    }
    if (button.dataset.billLinkOpen) {
      beginLink(button.dataset.billLinkOpen);
      return;
    }
    if (button.hasAttribute("data-bill-link-cancel")) {
      linkingId = null;
      render();
      return;
    }
    if (button.dataset.billLinkSave) {
      linkExistingExpense(button.dataset.billLinkSave);
      return;
    }
    if (button.dataset.billUnlink) {
      unlinkExpense(button.dataset.billUnlink, button.dataset.expenseId);
      return;
    }

    if (button.hasAttribute("data-pr-new")) {
      selectedId = null;
      render();
    } else if (button.hasAttribute("data-pr-close")) {
      selectedId = "closed";
      render();
    } else if (button.hasAttribute("data-pr-refresh")) {
      void refresh();
    } else if (button.dataset.prEdit) {
      selectedId = button.dataset.prEdit;

      render();
    } else if (button.dataset.prPost) {
      postTemplate(button.dataset.prPost);
    } else if (button.dataset.prToggle) {
      void modifyTemplate(button.dataset.prToggle, "toggle");
    } else if (button.dataset.prDelete) {
      void modifyTemplate(button.dataset.prDelete, "delete");
    }
  });

  root.addEventListener("change", (event) => {
    if (
      view === "recurring" &&
      (event.target.id === "pr-type" || event.target.id === "pr-category")
    ) {
      updateFields();
    }
  });

  root.addEventListener("submit", (event) => {
    if (view === "recurring" && event.target.id === "pr-form") {
      event.preventDefault();

      void saveTemplate(event.target);
    }
  });

  // Pull changed templates without changing monthly financial records.
  // Keep locally open editors and any mutation in progress untouched.
  async function syncRecurringTemplates() {
    if (!hasAccess() || !loaded || !navigator.onLine ||
        document.hidden || busy || recurringRefreshRunning ||
        selectedId !== "closed") return;

    const accountId = ownerId;
    const token = generation;
    const snapshot = JSON.stringify(templates);
    recurringRefreshRunning = true;
    lastRecurringCheckAt = Date.now();

    try {
      const { data: rows, error } = await clientTable()
        .select(
          "id,user_id,entry_type,title," +
          "category,custom_category,amount," +
          "day_of_month,start_month,active"
        )
        .eq("user_id", accountId)
        .order("created_at", { ascending: true });
      if (error) throw error;

      // An account switch, manual load, form open, or local
      // edit takes priority over the background response.
      if (token !== generation || ownerId !== accountId ||
          !hasAccess() || busy || selectedId !== "closed" ||
          JSON.stringify(templates) !== snapshot) return;

      const latest = rows || [];
      if (JSON.stringify(latest) !== snapshot) {
        templates = latest;
        errorText = "";
        if (view === "recurring" || view === "dashboard") render();
      }
    } catch (error) {
      console.warn("Penvoria recurring refresh failed:", error);
    } finally {
      recurringRefreshRunning = false;
    }
  }

  function checkRecurringOnReturn() {
    if (Date.now() - lastRecurringCheckAt >= 60000) {
      void syncRecurringTemplates();
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkRecurringOnReturn();
  });
  window.addEventListener("focus", checkRecurringOnReturn);
  window.addEventListener("online", checkRecurringOnReturn);
  setInterval(checkRecurringOnReturn, 60000);

  window.PenvoriaRecurring = {
    loadForUser,
    reset,
    syncRecurringTemplates,
    canRecordPayment,
    getMonthBillSchedule(monthKey) {
      if (!loaded || !hasAccess() || !window.PenvoriaUpcomingBills ||
          !/^\d{4}-(0[1-9]|1[0-2])$/.test(monthKey)) return null;

      // Read existing monthly data without creating or changing a budget month.
      const expenses = state.months?.[monthKey]?.expenses || [];
      const helper = window.PenvoriaUpcomingBills;
      return helper.getSchedule(templates, monthKey, helper.localToday(), expenses);
    },
  };
})();
``````

### `report-range.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/report-range.js)

``````javascript
"use strict";

// Penvoria v1.1: month-scoped CSV/PDF reports.
// JSON backup continues to use the original export.js handler.
(() => {
  const format = document.getElementById("exportFormat");
  const originalButton = document.getElementById("exportReportBtn");
  const container = document.querySelector(".export-controls");
  if (!format || !originalButton || !container) return;

  const scope = document.createElement("div");
  scope.className = "report-range-controls";
  scope.innerHTML = `
    <label class="report-scope-label">
      <span class="sr-only">Report period</span>
      <select id="reportScope" aria-label="Report period">
        <option value="selected">Selected month</option>
        <option value="range">Month range</option>
        <option value="all">All loaded months</option>
      </select>
    </label>
    <label class="report-month-label" id="reportFromLabel" hidden>
      From <input id="reportFrom" type="month" aria-label="From month">
    </label>
    <label class="report-month-label" id="reportToLabel" hidden>
      To <input id="reportTo" type="month" aria-label="To month">
    </label>
  `;
  const reportButton = document.createElement("button");
  reportButton.type = "button";
  reportButton.id = "rangeExportBtn";
  reportButton.className = "secondary backup-btn";
  reportButton.textContent = "Export report";
  container.append(scope, reportButton);

  const period = scope.querySelector("#reportScope");
  const from = scope.querySelector("#reportFrom");
  const to = scope.querySelector("#reportTo");
  const fromLabel = scope.querySelector("#reportFromLabel");
  const toLabel = scope.querySelector("#reportToLabel");
  const validMonth = (value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value);

  function updateControls() {
    const isReport = format.value !== "json";
    const isRange = isReport && period.value === "range";
    scope.hidden = !isReport;
    reportButton.hidden = !isReport;
    originalButton.hidden = isReport;
    fromLabel.hidden = !isRange;
    toLabel.hidden = !isRange;
  }
  format.addEventListener("change", updateControls);
  period.addEventListener("change", updateControls);
  updateControls();

  const amount = (n) => Number(n || 0).toFixed(2);
  const types = ["income", "needs", "savings", "expenses"];
  const normal = (raw) =>
    Object.fromEntries(
      types.map((type) => [type, Array.isArray(raw?.[type]) ? raw[type] : []]),
    );

  function selectedMonths() {
    const all = Object.entries(state.months || {})
      .filter(
        ([key, raw]) =>
          validMonth(key) &&
          types.some(
            (type) => Array.isArray(raw?.[type]) && raw[type].length > 0,
          ),
      )
      .sort(([a], [b]) => a.localeCompare(b));

    const mode = period.value;
    if (mode === "all") return all;
    if (mode === "selected") return all.filter(([key]) => key === month);

    const start = from.value;
    const end = to.value;
    if (!validMonth(start) || !validMonth(end) || start > end) {
      throw new Error(
        "Choose a valid From and To month (From must be earlier).",
      );
    }
    return all.filter(([key]) => key >= start && key <= end);
  }

  function getReport() {
    const months = selectedMonths();
    if (!months.length) {
      throw new Error("No recorded financial entries for the selected period.");
    }
    const summary = [];
    const entries = [];

    for (const [key, raw] of months) {
      const record = normal(raw);
      const t = totals(record);
      summary.push([
        key,
        t.income,
        t.incomeReceived,
        t.needBudget,
        t.savings,
        t.savingsTransferred,
        t.expenses,
        t.cashRemainder,
      ]);

      for (const item of record.income) {
        entries.push([
          key,
          "Income",
          item.title || "Income",
          "",
          item.date || "",
          item.amount,
          item.received ?? item.amount,
        ]);
      }
      for (const item of record.needs) {
        entries.push([
          key,
          "Needs",
          categoryName(item, "needs"),
          categoryName(item, "needs"),
          "",
          item.amount,
          "",
        ]);
      }
      for (const item of record.savings) {
        entries.push([
          key,
          "Savings",
          item.title || "Savings",
          "",
          item.date || "",
          item.amount,
          item.transferred ?? 0,
        ]);
      }
      for (const item of record.expenses) {
        entries.push([
          key,
          "Expense",
          item.title || "Expense",
          categoryName(item, "expenses"),
          item.date || "",
          "",
          item.amount,
        ]);
      }
    }
    const start = months[0][0];
    const end = months[months.length - 1][0];
    return { summary, entries, start, end };
  }

  function csvCell(value) {
    let text = String(value ?? "");
    // Protect spreadsheet readers against formulas in descriptions/categories.
    if (/^[\s]*[=+@\-]/.test(text) && !/^-?\d+(?:\.\d+)?$/.test(text)) {
      text = "'" + text;
    }
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function makeCsv(report) {
    const header1 = [
      "Month",
      "Planned income",
      "Income received",
      "Needs planned",
      "Savings planned",
      "Savings transferred",
      "Expenses paid",
      "Cash remainder",
    ];
    const header2 = [
      "Month",
      "Type",
      "Description",
      "Category",
      "Date",
      "Planned",
      "Actual",
    ];
    const lines = [
      ["Penvoria financial summary (MVR)"],
      header1,
      ...report.summary.map((row) => [row[0], ...row.slice(1).map(amount)]),
      [],
      ["Entries (MVR)"],
      header2,
      ...report.entries.map((row) =>
        row.map((value, i) => (i >= 5 && value !== "" ? amount(value) : value)),
      ),
    ];
    return (
      "\uFEFF" + lines.map((row) => row.map(csvCell).join(",")).join("\r\n")
    );
  }

  function makePdf(report) {
    const PDF = window.jspdf?.jsPDF;
    if (!PDF)
      throw new Error("PDF library did not load. Try CSV or reload online.");
    const pdf = new PDF({ orientation: "landscape" });
    if (typeof pdf.autoTable !== "function") {
      throw new Error("PDF tables library did not load. Reload while online.");
    }
    pdf.setFontSize(16);
    pdf.text("Penvoria | Financial report", 14, 17);
    pdf.setFontSize(10);
    pdf.text(`${report.start} to ${report.end} | Currency: MVR`, 14, 24);
    pdf.autoTable({
      startY: 30,
      head: [
        [
          "Month",
          "Income planned",
          "Received",
          "Needs",
          "Savings planned",
          "Transferred",
          "Expenses",
          "Cash remaining",
        ],
      ],
      body: report.summary.map((row) => [row[0], ...row.slice(1).map(amount)]),
      styles: { fontSize: 8 },
    });
    let y = pdf.lastAutoTable.finalY + 12;
    if (y > pdf.internal.pageSize.getHeight() - 22) {
      pdf.addPage();
      y = 17;
    }
    pdf.setFontSize(12);
    pdf.text("Recorded and planned entries", 14, y);
    pdf.autoTable({
      startY: y + 5,
      head: [
        [
          "Month",
          "Type",
          "Description",
          "Category",
          "Date",
          "Planned",
          "Actual",
        ],
      ],
      body: report.entries.map((row) =>
        row.map((value, i) =>
          i >= 5 && value !== "" ? amount(value) : String(value ?? ""),
        ),
      ),
      styles: { fontSize: 8, overflow: "linebreak" },
      columnStyles: { 2: { cellWidth: 60 }, 3: { cellWidth: 44 } },
    });
    return pdf.output("blob");
  }

  async function download(blob, filename) {
    const onIOS =
      /iPhone|iPad|iPod/i.test(navigator.userAgent || "") ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (
      onIOS &&
      typeof File !== "undefined" &&
      navigator.share &&
      navigator.canShare
    ) {
      const file = new File([blob], filename, { type: blob.type });
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: "Penvoria report" });
          return;
        } catch (e) {
          if (e.name === "AbortError") return;
          console.warn("Sharing unavailable; downloading instead.", e);
        }
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  reportButton.addEventListener("click", async () => {
    if (!window.penvoriaCloud?.ready || !window.penvoriaCloud?.user) {
      alert("Please sign in and finish loading your financial records.");
      return;
    }
    const formatName = format.value;
    if (!["csv", "pdf"].includes(formatName)) return;
    reportButton.disabled = true;
    try {
      const report = getReport();
      const filename = `penvoria-report-${report.start}-to-${report.end}.${formatName}`;
      const blob =
        formatName === "csv"
          ? new Blob([makeCsv(report)], { type: "text/csv;charset=utf-8" })
          : makePdf(report);
      await download(blob, filename);
    } catch (error) {
      alert(error.message || "Report export failed.");
      console.error("Penvoria report error:", error);
    } finally {
      reportButton.disabled = false;
    }
  });
})();
``````

### `reset-password.html`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/reset-password.html)

``````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#11796f" />

    <title>Reset Password | Penvoria</title>

    <link rel="icon" href="favicon.svg" type="image/svg+xml" />

    <script src="theme.js"></script>
    <link rel="stylesheet" href="style.css" />
  </head>

  <body>
    <section class="auth-screen">
      <div class="auth-card">
        <div class="auth-brand">
          <span class="auth-logo">◈</span>

          <div>
            <h1>Penvoria</h1>
            <p>Your money. Your plan.</p>
          </div>
        </div>

        <h2 id="resetHeading">Reset your password</h2>

        <p id="resetIntro" class="auth-subtitle">
          Enter the email address linked to your Penvoria account.
        </p>

        <!-- REQUEST RESET EMAIL -->
        <form id="requestForm">
          <div class="field">
            <label for="resetEmail"> Email address </label>

            <input
              id="resetEmail"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <button id="requestButton" class="primary auth-submit" type="submit">
            Send reset link
          </button>
        </form>

        <!-- SET NEW PASSWORD -->
        <form id="changeForm" hidden>
          <div class="field">
            <label for="newPassword"> New password </label>

            <input
              id="newPassword"
              type="password"
              autocomplete="new-password"
              minlength="8"
              required
            />
          </div>

          <div class="field">
            <label for="confirmPassword"> Confirm new password </label>

            <input
              id="confirmPassword"
              type="password"
              autocomplete="new-password"
              minlength="8"
              required
            />
          </div>

          <button id="changeButton" class="primary auth-submit" type="submit">
            Update password
          </button>
        </form>

        <p
          id="resetMessage"
          class="auth-message"
          role="status"
          aria-live="polite"
        ></p>

        <p class="auth-switch">
          <a
            href="index.html"
            style="
              color: var(--accent);
              font-weight: 700;
              text-decoration: none;
            "
          >
            Back to sign in
          </a>
        </p>
      </div>
    </section>

    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="config.js"></script>

    <script>
      "use strict";

      const heading = document.getElementById("resetHeading");

      const intro = document.getElementById("resetIntro");

      const requestForm = document.getElementById("requestForm");

      const changeForm = document.getElementById("changeForm");

      const messageBox = document.getElementById("resetMessage");

      const requestButton = document.getElementById("requestButton");

      const changeButton = document.getElementById("changeButton");

      const config = window.PENVORIA_CONFIG;

      let client = null;

      function status(text, isError = false) {
        messageBox.textContent = text;

        messageBox.classList.toggle("auth-error", isError);
      }

      function showChangeForm() {
        requestForm.hidden = true;
        changeForm.hidden = false;

        heading.textContent = "Choose a new password";

        intro.textContent =
          "Use a new password with at least eight characters.";

        status("");
      }

      function showRequestForm() {
        requestForm.hidden = false;
        changeForm.hidden = true;

        heading.textContent = "Reset your password";

        intro.textContent =
          "Enter the email address linked to your Penvoria account.";
      }

      async function initialize() {
        try {
          if (
            !config?.url ||
            !config?.publishableKey ||
            typeof window.supabase?.createClient !== "function"
          ) {
            throw new Error("Penvoria authentication is unavailable.");
          }

          client = window.supabase.createClient(
            config.url,
            config.publishableKey,
          );

          // Detect a valid password recovery link.
          client.auth.onAuthStateChange((event, session) => {
            if (event === "PASSWORD_RECOVERY" && session) {
              showChangeForm();
            }
          });

          const returningFromEmail =
            new URLSearchParams(window.location.search).get("mode") ===
              "update" ||
            new URLSearchParams(window.location.hash.slice(1)).get("type") ===
              "recovery";

          if (returningFromEmail) {
            const { data, error } = await client.auth.getSession();

            if (error || !data.session) {
              showRequestForm();

              status(
                "Reset link expired or invalid. Request a new email.",
                true,
              );
            } else {
              showChangeForm();
            }
          }
        } catch (error) {
          status(error.message, true);
          requestButton.disabled = true;
        }
      }

      /* =====================================
       SEND RESET EMAIL
       ===================================== */

      requestForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!client) return;

        requestButton.disabled = true;
        status("Sending reset email...");

        try {
          const redirect = new URL(
            "reset-password.html?mode=update",
            window.location.href,
          );

          const { error } = await client.auth.resetPasswordForEmail(
            document.getElementById("resetEmail").value.trim(),
            {
              redirectTo: redirect.href,
            },
          );

          if (error) throw error;

          status(
            "If an account exists for that email, " +
              "a reset link will be sent. " +
              "Check your inbox and spam folder.",
          );
        } catch (error) {
          status(error.message || "Could not send reset email.", true);
        } finally {
          requestButton.disabled = false;
        }
      });

      /* =====================================
       UPDATE PASSWORD
       ===================================== */

      changeForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!client) return;

        const password = document.getElementById("newPassword").value;

        const confirm = document.getElementById("confirmPassword").value;

        if (password.length < 8) {
          status("Enter at least eight characters.", true);
          return;
        }

        if (password !== confirm) {
          status("Passwords do not match.", true);
          return;
        }

        changeButton.disabled = true;
        status("Updating password...");

        try {
          const { data: user, error: userError } = await client.auth.getUser();

          if (userError || !user.user) {
            throw new Error("Your reset link expired. Please request another.");
          }

          const { error } = await client.auth.updateUser({
            password,
          });

          if (error) throw error;

          changeForm.reset();

          // Remove recovery parameters from URL.
          window.history.replaceState(null, "", "reset-password.html");

          // End the recovery session locally.
          const { error: signOutError } = await client.auth.signOut({
            scope: "local",
          });

          if (signOutError) {
            throw signOutError;
          }

          changeForm.hidden = true;
          requestForm.hidden = true;

          heading.textContent = "Password updated";

          intro.textContent = "You can now sign in with your new password.";

          status("Your password was changed successfully.");
        } catch (error) {
          status(error.message || "Could not update password.", true);
        } finally {
          changeButton.disabled = false;
        }
      });

      void initialize();
    </script>
  </body>
</html>
``````

### `savings-goals-model.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/savings-goals-model.js)

``````javascript
"use strict";
(function goalsModel(){
 const validMonth = key=>/^\d{4}-(0[1-9]|1[0-2])$/.test(String(key));
 function validDate(key) {
  if(!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(key)))return false;
  const date=new Date(Date.UTC(Number(key.slice(0,4)),Number(key.slice(5,7))-1,Number(key.slice(8))));
  return date.toISOString().slice(0,10)===key;
 }
 function collectGoals(months,selectedMonth=null,includeDeleted=false) {
  const records=months&&typeof months==="object"?months:{};
  const result=[],seen=new Set();
  for(const key of Object.keys(records).sort()){
   if(!validMonth(key)||(selectedMonth&&key>selectedMonth))continue;
   for(const goal of Array.isArray(records[key]?.goals)?records[key].goals:[]){
    if(!goal||typeof goal.id!=="string"||!goal.id||seen.has(goal.id)||(!includeDeleted&&goal.deleted))continue;
    const amount=Number(goal.target);
    if(!Number.isFinite(amount)||amount<=0)continue;
    seen.add(goal.id);
    result.push({...goal,ownerMonth:key,target:Math.round(amount*100)/100});
   }
  }
  return result;
 }
 function goalProgress(goal,months) {
  if(!goal?.id)return{transferred:0,remaining:0,percent:0,count:0};
  let cents=0,count=0;
  for(const [key,record] of Object.entries(months||{})){
   if(!validMonth(key)||key<goal.ownerMonth)continue;
   for(const saving of Array.isArray(record?.savings)?record.savings:[]){
    if(!saving||saving.goalId!==goal.id)continue;
    const n=Number(saving.transferred);
    if(Number.isFinite(n)&&n>0){cents+=Math.round(n*100);count++;}
   }
  }
  const target=Math.max(1,Math.round(Number(goal.target)*100));
  return{
   transferred:cents/100,remaining:Math.max(0,target-cents)/100,
   percent:Math.min(100,Math.round(cents/target*10000)/100),count
  };
 }

 // Display all saved entries linked to a goal, including zero-transfer plans.
 // This is read-only and does not change existing financial records.
 function linkedTransactions(goal,months) {
  if(!goal?.id)return[];
  const result=[];
  for(const key of Object.keys(months||{}).sort()){
   if(!validMonth(key)||key<goal.ownerMonth)continue;
   const entries=Array.isArray(months[key]?.savings)?months[key].savings:[];
   for(const item of entries){
    if(!item||item.goalId!==goal.id)continue;
    const planned=Number(item.amount),transferred=Number(item.transferred);
    result.push({
     month:key,id:typeof item.id==="string"?item.id:"",
     title:String(item.title||"Savings entry"),
     date:validDate(item.date)&&item.date.startsWith(key+"-")?item.date:null,
     planned:Number.isFinite(planned)&&planned>=0?Math.round(planned*100)/100:0,
     transferred:Number.isFinite(transferred)&&transferred>=0?Math.round(transferred*100)/100:0
    });
   }
  }
  return result.sort((a,b)=>(b.date||b.month).localeCompare(a.date||a.month)||a.title.localeCompare(b.title));
 }
 const api={validMonth,validDate,collectGoals,goalProgress,linkedTransactions};
 if(typeof window!=="undefined")window.PenvoriaGoalsModel=api;
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();
``````

### `savings-goals.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/savings-goals.css)

``````css
/* Savings Goals uses existing Penvoria theme variables. */
.pg-shortcut{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.pg-shortcut .panel-sub{margin:0}.pg-shortcut button{min-height:40px}
.pg-list{display:grid;gap:12px;margin-top:16px}
.pg-card{border:1px solid var(--border);border-radius:12px;background:var(--bg);padding:15px;min-width:0}
.pg-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap}
.pg-card h3{margin:0 0 5px;font-size:15px}.pg-card small,.pg-meta,.pg-muted{color:var(--muted);font-size:12px}
.pg-card strong{font-size:13px;overflow-wrap:anywhere}.pg-progress{height:9px;border-radius:99px;background:var(--border);overflow:hidden;margin:14px 0}
.pg-progress span{display:block;height:100%;background:var(--accent);border-radius:99px}
.pg-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}
.pg-actions button{min-height:40px}
.pg-editor{border-color:var(--accent)}
.pg-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0}
.pg-fields label{display:grid;gap:5px;font-size:13px;font-weight:600;min-width:0}
.pg-fields input{min-width:0;width:100%;min-height:43px;border:1px solid var(--border);border-radius:8px;padding:9px;background:var(--panel);color:var(--text);font-size:16px}
@media(max-width:700px){.pg-fields{grid-template-columns:minmax(0,1fr)}.pg-actions button{flex:1 1 auto}.pg-shortcut button{width:100%}}

/* Saved transfers linked to active, archived and recoverably deleted goals. */
.pg-transactions{margin-top:14px;border:1px solid var(--border);border-radius:10px;padding:10px 12px;background:var(--panel)}
.pg-transactions summary{cursor:pointer;font-size:13px;font-weight:700;color:var(--text);padding:3px 0}
.pg-transactions summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.pg-transaction-list{list-style:none;margin:12px 0 8px;padding:0;display:grid;gap:10px}
.pg-transaction-list li{display:flex;align-items:start;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--border)}
.pg-transaction-list li>div{min-width:0}
.pg-transaction-list strong{display:block;font-size:13px;overflow-wrap:anywhere}
.pg-transaction-list small{display:block;margin-top:4px;color:var(--muted)}
.pg-transaction-values{text-align:right}
.pg-delete{color:var(--danger,#d25b58)!important}
@media(max-width:500px){.pg-transaction-list li{gap:8px}.pg-transaction-values{max-width:50%}}
``````

### `savings-goals.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/savings-goals.js)

``````javascript
"use strict";
(function installGoals(){
 const root=document.getElementById("app");
 const model=window.PenvoriaGoalsModel;
 if(!root||!model)return;
 const safe=value=>escapeHtml(value==null?"":String(value));
 let editingId=null,showArchived=false,showDeleted=false;
 const isReady=()=>!!window.penvoriaCloud?.ready&&!!window.penvoriaCloud?.user;
 const list=(includeDeleted=false)=>model.collectGoals(state.months||{},null,includeDeleted);
 const find=id=>list().find(x=>x.id===id);
 function validLink(id,key,entryId=null){
  const g=list(true).find(x=>x.id===id);
  if(!g||g.ownerMonth>key)return false;
  if(!g.archived&&!g.deleted)return true;
  // Existing Savings entries remain editable after their goal is archived.
  // Archived goals cannot be newly attached to a different transfer.
  return!!(entryId&&state.months?.[key]?.savings?.some(
    x=>x.id===entryId&&x.goalId===id
  ));
 }
 function optionsHTML(selected="",key=month){
  if(!isReady())return"";
  const options=list(true).filter(g=>g.ownerMonth<=key&&(!g.archived&&!g.deleted||g.id===selected));
  return `<div class="field">
    <label for="f_goalId">Savings goal (optional)</label>
    <select id="f_goalId" name="goalId"><option value="">No linked goal</option>
    ${options.map(g=>`<option value="${safe(g.id)}" ${selected===g.id?"selected":""}>
      ${safe(g.title)}${g.deleted?" (deleted)":g.archived?" (archived)":""}</option>`).join("")}
    </select><small>Only the amount actually transferred counts as progress.</small></div>`;
 }
 function canEdit(key){
  const c=window.penvoriaCloud;
  return!!(isReady()&&navigator.onLine&&!c.recoveryError&&!c.syncing&&!c.conflicts?.size&&!c.drafts?.[key]);
 }
 function persist(key){window.penvoriaCloud.queueSave(key,state.months[key]);}
 function editorHTML(){
  const g=editingId==="new"?null:find(editingId);
  return `<section class="panel pg-editor"><h2>${g?"Edit":"New"} savings goal</h2>
   <form id="pg-form"><div class="pg-fields">
    <label>Goal name<input name="title" type="text" required maxlength="80" value="${safe(g?.title||"")}" placeholder="Emergency fund"></label>
    <label>Target amount (MVR)<input name="target" type="number" min="0.01" step="0.01" required value="${safe(g?.target||"")}"></label>
    <label>Deadline (optional)<input name="deadline" type="date" value="${safe(g?.deadline||"")}"></label>
   </div><p class="pr-note">A goal is stored in its creation month. Only linked actual savings transfers add progress.</p>
   <div class="pg-actions"><button class="primary" type="submit">Save goal</button>
    <button class="secondary" type="button" data-pg-cancel>Cancel</button></div></form></section>`;
 }
 function transactionsHTML(g){
  const entries=model.linkedTransactions(g,state.months||{});
  return `<details class="pg-transactions">
    <summary>Linked savings entries (${entries.length})</summary>
    ${entries.length?`<ul class="pg-transaction-list">
      ${entries.map(item=>`<li>
        <div><strong>${safe(item.title)}</strong>
          <small>${safe(item.date||item.month)}</small></div>
        <div class="pg-transaction-values">
          <strong>${money(item.transferred)} transferred</strong>
          <small>${money(item.planned)} planned</small>
        </div>
      </li>`).join("")}
    </ul>`:'<p class="pg-muted">No linked savings entries.</p>'}
    <p class="pg-muted">These are saved Savings entries. Edit their details in Planning for the corresponding month.</p>
  </details>`;
 }
 function card(g){
  const p=model.goalProgress(g,state.months);
  return `<article class="pg-card">
    <div class="pg-card-top"><div><h3>${safe(g.title)}</h3>
      <small>${g.archived?"Archived":p.remaining===0?"Goal reached":"In progress"}${g.deadline?" · Target "+safe(g.deadline):""}</small>
    </div><strong>${money(p.transferred)} / ${money(g.target)}</strong></div>
    <div class="pg-progress" role="progressbar" aria-label="${safe(g.title)} progress"
      aria-valuenow="${p.percent}" aria-valuemin="0" aria-valuemax="100">
      <span style="width:${p.percent}%"></span></div>
    <p class="pg-meta">${p.percent.toFixed(1)}% funded · ${money(p.remaining)} remaining · ${p.count} transfer(s)</p>
    ${transactionsHTML(g)}
    <div class="pg-actions">
      ${g.deleted?`<button type="button" class="secondary" data-pg-undelete="${safe(g.id)}">Restore deleted goal</button>`:
      `${g.archived?"":`<button type="button" class="primary" data-pg-contribute="${safe(g.id)}">Record transfer</button>`}
      <button type="button" class="secondary" data-pg-edit="${safe(g.id)}">Edit</button>
      <button type="button" class="secondary" data-pg-archive="${safe(g.id)}">${g.archived?"Restore":"Archive"}</button>
      ${g.archived?`<button type="button" class="secondary pg-delete" data-pg-delete="${safe(g.id)}">Delete goal</button>`:""}`}
    </div></article>`;
 }
 function goalsHTML(){
  if(!isReady())return'<section class="panel"><h2>Savings goals</h2><p>Sign in to view your goals.</p></section>';
  const all=list(true),records=all.filter(x=>!x.deleted),deleted=all.filter(x=>x.deleted),active=records.filter(x=>!x.archived),archived=records.filter(x=>x.archived);
  const cents=arr=>arr.reduce((n,g)=>n+Math.round(g.target*100),0)/100;
  const amounts=active.reduce((n,g)=>n+Math.round(model.goalProgress(g,state.months).transferred*100),0)/100;
  return `<section class="panel">
    <div class="panel-head"><div><h2>Savings goals</h2>
      <p class="panel-sub">Track real transfers against your targets.</p></div>
      <button type="button" class="primary" data-pg-new>+ New goal</button></div>
    <p>${active.length} active goal(s) · ${money(amounts)} transferred · ${money(cents(active))} targeted</p>
    <p class="pr-note">Planned savings alone do not count. Use Record transfer or link an existing Savings entry in Planning.</p>
   </section>
   ${editingId!==null?editorHTML():""}
   <section class="panel"><h2>Active goals</h2>
    <div class="pg-list">${active.length?active.map(card).join(""):'<p class="pg-muted">Create your first savings goal.</p>'}</div>
   </section>
   ${archived.length?`<section class="panel"><div class="panel-head"><h2>Archived (${archived.length})</h2>
    <button type="button" class="secondary" data-pg-toggle>${showArchived?"Hide":"Show"} archived</button></div>
    ${showArchived?`<div class="pg-list">${archived.map(card).join("")}</div>`:""}
   </section>`:""}
   ${deleted.length?`<section class="panel"><div class="panel-head"><h2>Deleted goals (${deleted.length})</h2>
    <button type="button" class="secondary" data-pg-toggle-deleted>${showDeleted?"Hide":"Show"} deleted</button></div>
    <p class="pg-muted">Deleted goals are hidden from active and archived lists. Their saved transactions are preserved. You can restore them here.</p>
    ${showDeleted?`<div class="pg-list">${deleted.map(card).join("")}</div>`:""}
   </section>`:""}`;
 }
 const oldRender=render;
 render=function(...args){
  const result=oldRender(...args);
  if(view==="goals")root.innerHTML=goalsHTML();
  else if(view==="planning")root.insertAdjacentHTML("afterbegin",
   `<section class="panel pg-shortcut"><div><h2>Savings goals</h2>
    <p class="panel-sub">Track progress towards targets using actual transfers.</p></div>
    <button type="button" class="secondary" data-pg-open>View savings goals</button></section>`);
  return result;
 };
 root.addEventListener("click",event=>{
  const btn=event.target.closest("button");if(!btn)return;
  if(btn.hasAttribute("data-pg-open")){view="goals";editingId=null;render();return;}
  if(view!=="goals")return;
  if(btn.hasAttribute("data-pg-new")){editingId="new";render();return;}
  if(btn.hasAttribute("data-pg-cancel")){editingId=null;render();return;}
  if(btn.hasAttribute("data-pg-toggle")){showArchived=!showArchived;render();return;}
  if(btn.hasAttribute("data-pg-toggle-deleted")){showDeleted=!showDeleted;render();return;}
  if(btn.dataset.pgDelete||btn.dataset.pgUndelete){
   const deleting=!!btn.dataset.pgDelete;
   const g=list(true).find(x=>x.id===(btn.dataset.pgDelete||btn.dataset.pgUndelete));
   if(!g||(deleting?(!g.archived||g.deleted):!g.deleted))return;
   if(!canEdit(g.ownerMonth)){alert("Wait for All changes saved and resolve cloud conflicts before modifying this goal.");return;}
   const entries=model.linkedTransactions(g,state.months||{});
   if(!confirm(deleting?
     `Delete archived goal "${g.title}"?\n\nIt will disappear from the goal lists. ${entries.length} linked savings entries will remain unchanged. You can restore this goal under Deleted goals.`:
     `Restore deleted goal "${g.title}" to Archived goals?`))return;
   if(!canEdit(g.ownerMonth))return;
   const item=state.months[g.ownerMonth]?.goals?.find(x=>x.id===g.id);
   if(!item||Boolean(item.deleted)===deleting)return;
   item.deleted=deleting;
   // An undeleted goal stays archived until explicitly restored.
   item.archived=true;
   persist(g.ownerMonth);
   editingId=null;
   render();
   return;
  }
  if(btn.dataset.pgEdit){editingId=btn.dataset.pgEdit;render();return;}
  if(btn.dataset.pgContribute){
   const g=find(btn.dataset.pgContribute);
   if(!g||g.archived||month<g.ownerMonth){alert("Select the goal's creation month or later.");return;}
   openModal("savings",null,{goalId:g.id});
   return;
  }
  if(btn.dataset.pgArchive){
   const g=find(btn.dataset.pgArchive);
   if(!g||!canEdit(g.ownerMonth)){alert("Wait for cloud sync before editing this goal.");return;}
   const yes=confirm(`${g.archived?"Restore":"Archive"} goal "${g.title}"? Existing transfers stay in Spending history.`);
   if(!yes||!canEdit(g.ownerMonth))return;
   const existing=state.months[g.ownerMonth]?.goals?.find(x=>x.id===g.id);
   if(!existing)return;
   existing.archived=!g.archived;
   persist(g.ownerMonth);render();
  }
 });
 root.addEventListener("submit",event=>{
  if(event.target.id!=="pg-form"||view!=="goals")return;
  event.preventDefault();
  const g=editingId==="new"?null:find(editingId);
  if(editingId!=="new"&&!g)return;
  const key=g?.ownerMonth||month;
  if(!canEdit(key)){alert("Wait for All changes saved and resolve conflicts before changing goals.");return;}
  const form=new FormData(event.target);
  const title=String(form.get("title")||"").trim(),target=Number(form.get("target"));
  const deadline=String(form.get("deadline")||"");
  if(!title||title.length>80||!Number.isFinite(target)||target<0.01||
     (deadline&&!model.validDate(deadline))){alert("Enter a name, positive target and valid date.");return;}
  const item=g?state.months[key]?.goals?.find(x=>x.id===g.id):null;
  if(g&&!item)return;
  const next={id:g?.id||makeId(),title,target:Math.round(target*100)/100,
    deadline,archived:g?.archived||false};
  if(item)Object.assign(item,next);
  else data(key).goals.push(next);
  persist(key);editingId=null;render();
 });
 window.PenvoriaGoals={validLink,optionsHTML};
})();
``````

### `spending-insights-model.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/spending-insights-model.js)

``````javascript
"use strict";
(function spendingModel(){
 const validMonth=k=>/^\d{4}-(0[1-9]|1[0-2])$/.test(String(k));
 const cents=n=>Math.round(Number(n)*100);
 function shiftMonth(key,delta){
  if(!validMonth(key)||!Number.isInteger(delta))return null;
  const d=new Date(Date.UTC(Number(key.slice(0,4)),Number(key.slice(5))-1+delta,1));
  return String(d.getUTCFullYear()).padStart(4,"0")+"-"+String(d.getUTCMonth()+1).padStart(2,"0");
 }
 function categoryName(item,type="expenses"){
  if(!item||typeof item!=="object")return "Uncategorized";
  if(item.category==="Other / Custom"){
    return String(item.customCategory||item.title||"Other / Custom").trim()||"Other / Custom";
  }
  return String(item.category||(type==="needs"?item.title:"")||"Uncategorized").trim()||"Uncategorized";
 }
 function monthSpending(record={},key=""){
  const byCategory=new Map(),byDay=new Map(),allocations=new Map();
  let totalCents=0,count=0;
  for(const item of Array.isArray(record?.expenses)?record.expenses:[]){
   const v=Number(item?.amount);
   if(!Number.isFinite(v)||v<=0)continue;
   const amt=cents(v);
   totalCents+=amt;count++;
   const cat=categoryName(item);
   byCategory.set(cat,(byCategory.get(cat)||0)+amt);
   const date=String(item?.date||"");
   if(key&&date.startsWith(key+"-")&&/^\d{4}-\d{2}-\d{2}$/.test(date)){
    const day=Number(date.slice(8,10));
    const last=new Date(Date.UTC(Number(key.slice(0,4)),Number(key.slice(5)),0)).getUTCDate();
    if(day>=1&&day<=last)byDay.set(date,(byDay.get(date)||0)+amt);
   }
  }
  for(const item of Array.isArray(record?.needs)?record.needs:[]){
   const amount=Number(item?.amount);
   if(!Number.isFinite(amount)||amount<=0)continue;
   const cat=categoryName(item,"needs");
   allocations.set(cat,(allocations.get(cat)||0)+cents(amount));
  }
  const categories=[...byCategory].map(([name,amountCents])=>{
   const budgetCents=allocations.get(name)||0;
   return{name,amount:amountCents/100,share:totalCents?Math.round(amountCents/totalCents*10000)/100:0,
    planned:budgetCents/100,overBudget:budgetCents>0&&amountCents>budgetCents};
  }).sort((a,b)=>b.amount-a.amount||a.name.localeCompare(b.name));
  const days=[...byDay].map(([date,amt])=>({date,amount:amt/100}))
   .sort((a,b)=>b.amount-a.amount||a.date.localeCompare(b.date));
  return{total:totalCents/100,count,average:count?Math.round(totalCents/count)/100:0,
    categories,days,allocations:[...allocations].map(([name,amount])=>({name,amount:amount/100}))};
 }
 function comparison(months,month){
  if(!validMonth(month))return null;
  const entries=months&&typeof months==="object"?months:{};
  const prevMonth=shiftMonth(month,-1);
  const current=monthSpending(entries[month]||{},month);
  const previous=monthSpending(entries[prevMonth]||{},prevMonth);
  const hasPrevious=Object.hasOwn(entries,prevMonth);
  const prevMap=new Map(previous.categories.map(c=>[c.name,c.amount]));
  const categories=current.categories.map(c=>({...c,
    previous:prevMap.get(c.name)||0,delta:Math.round((c.amount-(prevMap.get(c.name)||0))*100)/100}));
  return{month,previousMonth:prevMonth,current,previous,hasPrevious,
    difference:Math.round((current.total-previous.total)*100)/100,
    percentChange:previous.total>0?
      Math.round((current.total-previous.total)/previous.total*10000)/100:null,
    categories};
 }
 function trend(months,month,count=6){
  if(!validMonth(month)||!Number.isInteger(count)||count<1||count>24)return[];
  const entries=months&&typeof months==="object"?months:{};
  return Array.from({length:count},(_,i)=>{
    const key=shiftMonth(month,i-count+1);
    return{month:key,...monthSpending(entries[key]||{},key),hasData:Object.hasOwn(entries,key)};
  });
 }
 const api={shiftMonth,categoryName,monthSpending,comparison,trend};
 if(typeof window!=="undefined")window.PenvoriaSpendingInsights=api;
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();
``````

### `spending-insights-ui.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/spending-insights-ui.js)

``````javascript
"use strict";
(function spendingUI(){
 const root=document.getElementById("app"),logic=window.PenvoriaSpendingInsights;
 if(!root||!logic)return;
 const safe=x=>escapeHtml(x==null?"":String(x));
 const compactMonth=key=>{
  if(!key)return"";
  return new Date(key+"-01T12:00:00").toLocaleDateString("en-US",{month:"short",year:"2-digit"});
 };
 function html(){
  if(!window.penvoriaCloud?.ready)return'<section class="panel"><h2>Spending insights</h2><p>Sign in to explore your spending.</p></section>';
  const report=logic.comparison(state.months||{},month);
  if(!report)return'<section class="panel">Select a valid month.</section>';
  const cur=report.current;
  const trends=logic.trend(state.months,month,6);
  const highest=Math.max(1,...trends.map(x=>x.total));
  const biggest=cur.categories[0];
  const change=report.percentChange===null?"Not comparable":
    (report.percentChange>0?"+":"")+report.percentChange.toFixed(1)+"%";
  const diff=report.difference>0?"increase":report.difference<0?"decrease":"no change";
  const allocWarnings=cur.categories.filter(x=>x.overBudget);
  return `<section class="panel si-intro">
      <div class="panel-head"><div><h2>Spending insights</h2>
        <p class="panel-sub">Analyze actual expenses for ${safe(monthLabel(month))}.</p></div>
        <button class="secondary" type="button" data-si-spending>Back to Spending</button></div>
      <div class="si-kpis">
        <div><span>Spent this month</span><strong>${money(cur.total)}</strong></div>
        <div><span>Transactions</span><strong>${cur.count}</strong></div>
        <div><span>Average transaction</span><strong>${money(cur.average)}</strong></div>
        <div><span>Largest category</span><strong>${biggest?safe(biggest.name):"No expenses"}</strong></div>
      </div>
    </section>
    <section class="panel">
      <h2>Month-over-month comparison</h2>
      <p class="panel-sub">${safe(monthLabel(report.previousMonth))} vs ${safe(monthLabel(month))}</p>
      ${report.hasPrevious?`
        <div class="si-compare">
          <div><small>Previous month</small><strong>${money(report.previous.total)}</strong></div>
          <div><small>Current month</small><strong>${money(cur.total)}</strong></div>
          <div><small>Change</small><strong>${safe(change)}</strong></div>
        </div>
        <p class="pr-note">Expenses ${diff} by ${money(Math.abs(report.difference))} from the previous month.
          Percentage is unavailable when the previous month had no recorded spending.</p>
      `:'<p class="pg-muted">No previous-month budget record yet; a comparison will appear once it exists.</p>'}
    </section>
    <section class="panel">
      <h2>Six-month spending trend</h2>
      <p class="panel-sub">Monthly total expenses, including months with no recorded spending.</p>
      <div class="si-trend" role="group" aria-label="Last six months spending trend">
        ${trends.map(t=>`
          <div class="si-month">
            <strong>${money(t.total)}</strong>
            <div class="si-bar-area" role="img" aria-label="${safe(compactMonth(t.month))}: ${money(t.total)}">
              <div class="si-bar" style="height:${Math.round(t.total/highest*100)}%"></div>
            </div>
            <small>${safe(compactMonth(t.month))}</small>
          </div>`).join("")}
      </div>
    </section>
    <section class="panel">
      <h2>Category spending</h2>
      <p class="panel-sub">Actual transactions by category, their share, and monthly allocation usage.</p>
      ${cur.categories.length?`<div class="si-category-list">${report.categories.map(c=>`
        <div class="si-category">
          <div class="si-category-top"><strong>${safe(c.name)}</strong>
            <span>${money(c.amount)} · ${c.share.toFixed(1)}%</span></div>
          <div class="si-category-track"><span style="width:${Math.min(100,c.share)}%"></span></div>
          <small>${c.planned>0?`${money(c.planned)} planned · ${c.overBudget?"Over budget":"Within plan"}`:
            "No matching Needs allocation"}
            ${report.hasPrevious?` · ${c.delta>0?"+":""}${money(c.delta)} vs previous month`:""}</small>
        </div>`).join("")}</div>`:'<p class="pg-muted">No recorded expenses for this month.</p>'}
      ${allocWarnings.length?`<p class="si-warning">${allocWarnings.length} categor${allocWarnings.length===1?"y is":"ies are"} over its monthly allocation.</p>`:""}
    </section>
    <section class="panel">
      <h2>Highest spending days</h2>
      <p class="panel-sub">The five dates with the most recorded expenses in ${safe(monthLabel(month))}.</p>
      ${cur.days.length?`<div class="si-days">${cur.days.slice(0,5).map(day=>`
        <div><span>${safe(day.date)}</span><strong>${money(day.amount)}</strong></div>
      `).join("")}</div>`:'<p class="pg-muted">No dated transactions in this month.</p>'}
    </section>
  `;
 }
 const old=render;
 render=function(...args){
  const result=old(...args);
  if(view==="insights")root.innerHTML=html();
  else if(view==="spending"||view==="history"){
   root.insertAdjacentHTML("afterbegin",`<section class="panel si-shortcut">
    <div><h2>Spending insights</h2><p class="panel-sub">
      Monthly comparisons, categories, and expensive days.</p></div>
    <button type="button" class="secondary" data-si-open>View spending insights</button>
    </section>`);
  }
  return result;
 };
 root.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button)return;
  if(button.hasAttribute("data-si-open")){
   view="insights";render();return;
  }
  if(button.hasAttribute("data-si-spending")){
   view="spending";render();
  }
 });
})();
``````

### `spending-insights.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/spending-insights.css)

``````css
/* v1.7 spending insights, respecting light/dark Penvoria tokens. */
.si-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:14px}
.si-kpis>div{border:1px solid var(--border);background:var(--bg);padding:12px;border-radius:11px;min-width:0}
.si-kpis span,.si-compare small{display:block;color:var(--muted);font-size:12px;margin-bottom:7px}
.si-kpis strong,.si-compare strong{font-size:16px;overflow-wrap:anywhere}
.si-compare{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0}
.si-compare>div{padding:13px;border:1px solid var(--border);border-radius:10px;background:var(--bg);min-width:0}
.si-trend{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;overflow-x:auto;margin:16px 0 8px}
.si-month{display:grid;grid-template-rows:auto 170px auto;gap:7px;text-align:center;min-width:0}
.si-month strong{font-size:10px;overflow-wrap:anywhere}
.si-month small{color:var(--muted);font-size:11px}
.si-bar-area{display:flex;align-items:flex-end;justify-content:center;min-width:0;border-bottom:1px solid var(--border)}
.si-bar{width:55%;min-height:0;background:var(--accent);border-radius:6px 6px 0 0}
.si-category-list{display:grid;gap:16px;margin-top:15px}
.si-category-top{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13px}
.si-category-top strong{overflow-wrap:anywhere}.si-category small{font-size:12px;color:var(--muted);display:block;margin-top:5px}
.si-category-track{height:9px;background:var(--bg);border-radius:99px;margin:9px 0;overflow:hidden}
.si-category-track span{display:block;background:var(--accent);height:100%;border-radius:99px}
.si-warning{color:var(--danger);font-weight:700;font-size:13px;margin-top:14px}
.si-days{display:grid;gap:10px;margin-top:14px}
.si-days>div{display:flex;justify-content:space-between;gap:10px;padding-bottom:9px;border-bottom:1px solid var(--border);font-size:13px}
.si-shortcut{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.si-shortcut .panel-sub{margin:0}.si-shortcut button{min-height:40px}
@media(max-width:700px){
 .si-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
 .si-compare{grid-template-columns:minmax(0,1fr)}
 .si-trend{gap:3px}.si-month{grid-template-rows:auto 120px auto}
 .si-month strong{font-size:9px}
 .si-shortcut button{width:100%}
}
``````

### `style.css`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/style.css)

``````css
/* ==========================================
   PENVORIA - MAIN STYLESHEET
   ========================================== */

/* 1. THEME VARIABLES */

:root {
  color-scheme: light;

  --bg: #f5f8f9;
  --panel: #ffffff;
  --text: #1a303d;
  --muted: #82919c;
  --border: #e7edef;

  --accent: #11796f;
  --accent2: #e4f5f1;
  --sidebar: #ffffff;
  --danger: #d46262;

  --shadow: 0 8px 28px rgba(23, 46, 60, 0.035);

  --radius: 14px;
  --card-gap: 20px;
}

html.dark,
body.dark {
  color-scheme: dark;

  --bg: #101c25;
  --panel: #192b36;
  --text: #ebf5f6;
  --muted: #9aaeba;
  --border: #2d4350;

  --accent: #60d0bf;
  --accent2: #204641;
  --sidebar: #162630;

  --shadow: none;
}

/* 2. GENERAL RESET */

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);

  font:
    14px/1.5 Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    "Segoe UI",
    sans-serif;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid #59bcb2;
  outline-offset: 2px;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

[hidden],
.hidden {
  display: none !important;
}

.positive {
  color: #158c7b !important;
}

.negative {
  color: #d46262 !important;
}

.muted {
  color: var(--muted);
}

/* 3. APPLICATION SHELL */

.shell {
  display: flex;
  min-height: 100vh;
}

.main {
  flex: 1;
  min-width: 0;
}

.content {
  max-width: 1500px;
  margin: auto;
  padding: 33px 39px 25px;
}

/* 4. SIDEBAR */

.sidebar {
  width: 249px;
  height: 100vh;
  flex-shrink: 0;

  position: sticky;
  top: 0;

  display: flex;
  flex-direction: column;

  padding: 24px 16px;

  background: var(--sidebar);
  border-right: 1px solid var(--border);
}

/* Sidebar brand */

.sidebar .brand {
  display: flex;
  align-items: center;
  gap: 11px;

  min-width: 0;
  margin: 0 0 36px;
  padding: 0 4px;

  color: var(--text);
  text-decoration: none;
}

/* Brand icon */

.sidebar .brand-icon {
  display: flex;
  align-items: center;
  justify-content: center;

  flex: 0 0 42px;
  width: 42px;
  height: 42px;

  border-radius: 12px;
  background: #128b80;
  color: #ffffff;

  font-size: 24px;
  font-weight: 600;
  line-height: 1;
}

/* Brand text */

.sidebar .brand-text {
  display: flex;
  flex-direction: column;
  justify-content: center;

  min-width: 0;
  gap: 4px;
}

/* Fix: text uses theme color, not fixed white */

.sidebar .brand-name {
  display: block;

  margin: 0;
  color: var(--text);

  font-size: 22px;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.8px;

  white-space: nowrap;
}

/* Fix: no inherited negative margins */

.sidebar .brand-tagline {
  display: block;

  margin: 0;
  color: var(--muted);

  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.15px;
  line-height: 1.4;

  white-space: nowrap;
}

/* Sidebar navigation */

.nav-label {
  margin: 0 13px 13px;

  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.6px;

  color: var(--muted);
}

.sidebar nav {
  display: grid;
  gap: 5px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 13px;

  padding: 12px 15px;

  border: 0;
  border-radius: 9px;

  background: transparent;
  color: var(--muted);

  font-size: 14px;
  font-weight: 600;
  text-align: left;

  width: 100%;
}

.nav:hover,
.nav.active {
  background: var(--accent2);
  color: var(--accent);
}

/* 5. TOP BAR */

.topbar {
  height: 73px;
  padding: 0 39px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: var(--panel);
  border-bottom: 1px solid var(--border);
}

.crumb {
  color: var(--muted);
  font-size: 12px;
}

.crumb b {
  color: var(--text);
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 35px;
  height: 35px;

  border: 0;
  border-radius: 9px;

  background: transparent;
  color: var(--text);
  font-size: 19px;
}

.icon-btn:hover {
  background: var(--accent2);
}

.avatar {
  display: grid;
  place-items: center;

  width: 34px;
  height: 34px;

  border-radius: 50%;

  background: var(--accent2);
  color: var(--accent);

  font-weight: 800;
}

.menu {
  display: none;
}

/* 6. PAGE HEADING */

.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;

  margin-bottom: 29px;
}

.eyebrow {
  margin-bottom: 7px;

  color: var(--accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.heading h1 {
  margin: 0 0 3px;

  font-size: 29px;
  letter-spacing: -1.1px;
}

.heading p {
  margin: 0;
  color: var(--muted);
}

.heading-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.month-label {
  display: flex;
  align-items: center;
  gap: 9px;

  color: var(--muted);
  font-weight: 600;
}

.month-label input {
  max-width: 153px;
  padding: 10px;

  border: 1px solid var(--border);
  border-radius: 9px;

  background: var(--panel);
  color: var(--text);
}

/* 7. BUTTONS */

.primary,
.secondary {
  padding: 11px 17px;

  border: 1px solid transparent;
  border-radius: 9px;

  font-weight: 700;
  white-space: nowrap;
}

.primary {
  background: #11796f;
  color: #ffffff;
}

.primary:hover {
  filter: brightness(0.93);
}

.secondary {
  background: var(--panel);
  border-color: var(--border);
  color: var(--text);
}

.secondary:hover {
  background: var(--bg);
}

body.dark .primary {
  background: #138678;
  color: #ffffff;
}

.logout-btn {
  padding: 9px 14px;
  font-size: 12px;
}

.mini-btn {
  padding: 6px;

  border: 0;
  background: transparent;

  color: var(--accent);
  font-weight: 700;
}

.mini-btn.danger {
  color: var(--danger);
}

/* 8. SUMMARY CARDS */

.cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));

  gap: var(--card-gap);
  margin-bottom: 24px;
}

.stat,
.panel {
  min-width: 0;

  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius);

  box-shadow: var(--shadow);
}

.stat {
  min-height: 151px;
  padding: 21px;
}

.stat-top {
  display: flex;
  justify-content: space-between;
  gap: 5px;

  color: var(--muted);

  font-size: 12px;
  font-weight: 600;
}

.stat-icon {
  display: grid;
  place-items: center;

  width: 32px;
  height: 32px;

  border-radius: 10px;

  background: var(--accent2);
  color: var(--accent);

  font-size: 18px;
}

.stat-value {
  margin: 17px 0 3px;

  font-size: 25px;
  font-weight: 800;
  letter-spacing: -0.8px;

  overflow-wrap: anywhere;
}

.stat-foot {
  color: var(--muted);
  font-size: 11px;
}

/* 9. DASHBOARD LAYOUT */

.dashboard-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(260px, 1fr);

  gap: 24px;
  margin-top: 19px;
}

.panel {
  padding: 22px;
  margin-bottom: 20px;
}

#app > .panel + .panel {
  margin-top: 24px;
}

.panel h2 {
  margin: 0 0 4px;

  font-size: 16px;
  letter-spacing: -0.3px;
}

.panel-sub {
  margin-bottom: 21px;

  color: var(--muted);
  font-size: 12px;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 12px;
  margin-bottom: 12px;
}

.panel-head .panel-sub {
  margin: 0;
}

/* 10. PROGRESS BARS */

.progress {
  height: 10px;
  margin: 10px 0;

  border-radius: 99px;
  overflow: hidden;

  background: var(--border);
}

.fill {
  height: 100%;
  border-radius: 99px;
  background: var(--accent);
}

.over-fill {
  background: #d45656 !important;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

/* 11. DATA TABLES */

.table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.data {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  white-space: nowrap;
}

.data th {
  padding: 12px 9px;

  background: var(--bg);
  color: var(--muted);

  font-size: 11px;
  font-weight: 700;
}

.data td {
  padding: 14px 9px;
  border-bottom: 1px solid var(--border);
}

.data tr:last-child td {
  border-bottom: 0;
}

.amount {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.pill {
  display: inline-block;

  padding: 4px 9px;
  border-radius: 99px;

  background: var(--accent2);
  color: var(--accent);

  font-size: 11px;
  font-weight: 700;
}

/* 12. EMPTY STATES */

.empty {
  padding: 30px 12px;

  color: var(--muted);
  text-align: center;
}

.empty strong {
  display: block;
  margin-bottom: 3px;
  color: var(--text);
}

/* 13. CHARTS AND OVERVIEW */

.barline {
  display: flex;
  gap: 4px;

  height: 14px;
  margin: 18px 0;

  border-radius: 99px;
  overflow: hidden;
}

.barline span {
  height: 100%;
}

.legend {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  color: var(--muted);
  font-size: 12px;
}

.dot {
  display: inline-block;

  width: 8px;
  height: 8px;
  margin-right: 6px;

  border-radius: 50%;
}

.kpi {
  font-size: 23px;
  font-weight: 800;
}

/* 14. MONTHLY HISTORY */

.history-list {
  display: grid;
  gap: 12px;
}

.history-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 15px;
  padding: 17px;

  border: 1px solid var(--border);
  border-radius: 11px;
}

.history-row:hover {
  background: var(--bg);
}

/* 15. PLANNING */

.planning-summary {
  margin-top: 15px;
}

.planning-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 12px;
  margin-top: 18px;
  padding: 16px;

  border: 1px solid var(--border);
  border-radius: 12px;

  background: var(--bg);
  font-size: 14px;
}

.planning-total strong {
  font-size: 17px;
}

.balance-row {
  margin-top: 8px;
  padding-top: 16px;

  border-top: 1px solid var(--border);
  font-size: 16px;
}

.plan-result {
  border-color: var(--accent);
}

.budget-warning {
  margin-top: 16px;
  padding: 13px 15px;

  border-radius: 10px;
  background: rgba(210, 75, 75, 0.1);

  color: #c54e4e;
  font-size: 13px;
  line-height: 1.6;
}

.comparison-title {
  margin: 25px 0 12px;

  font-size: 15px;
  font-weight: 700;
}

/* 16. SPENDING ALLOCATIONS */

.spending-stats {
  margin-bottom: 20px;
}

.allocation-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 20px;
  margin-top: 20px;
}

.allocation-card {
  min-width: 0;
  padding: 20px;

  border: 1px solid var(--border);
  border-radius: 14px;

  background: var(--panel);
}

.allocation-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 10px;
  margin-bottom: 20px;
}

.allocation-top h3 {
  margin: 0 0 5px;
  font-size: 16px;
}

.allocation-top p {
  margin: 0;
  font-size: 12px;
}

.allocation-status {
  padding: 6px 10px;

  border-radius: 30px;
  background: rgba(20, 135, 120, 0.12);

  color: #168877;
  font-size: 11px;
  font-weight: 600;
}

.allocation-status.over {
  background: rgba(212, 86, 86, 0.12);
  color: #d45656;
}

.allocation-amounts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  gap: 12px;
  margin-bottom: 18px;
}

.allocation-amounts > div {
  min-width: 0;
}

.allocation-amounts span {
  display: block;
  margin-bottom: 7px;

  color: var(--muted);
  font-size: 11px;
}

.allocation-amounts strong {
  display: block;

  font-size: 14px;
  overflow-wrap: anywhere;
}

.allocation-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 8px;
  margin-top: 10px;

  color: var(--muted);
  font-size: 11px;
}

/* 17. MODALS AND FORMS */

.overlay {
  position: fixed;
  inset: 0;
  z-index: 10;

  display: grid;
  place-items: center;

  padding: 16px;
  background: #102a3a88;
}

.modal {
  width: min(100%, 465px);
  max-height: 95vh;
  max-height: 95dvh;

  overflow: auto;
  padding: 24px;

  border-radius: 17px;
  background: var(--panel);
  color: var(--text);
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 19px;
}

.modal-head h2 {
  margin: 0;
}

.field {
  display: grid;
  gap: 6px;
  margin-bottom: 16px;
}

.field[hidden] {
  display: none !important;
}

.field label {
  font-size: 12px;
  font-weight: 700;
}

.field input,
.field select {
  width: 100%;
  padding: 12px;

  border: 1px solid var(--border);
  border-radius: 9px;

  background: var(--bg);
  color: var(--text);
}

.field select {
  cursor: pointer;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 9px;

  margin-top: 20px;
}

.hint {
  color: var(--muted);
  font-size: 12px;
}

/* 18. FOOTER */

footer {
  padding: 22px 0;

  color: var(--muted);
  font-size: 11px;
  text-align: center;
}

/* 19. AUTHENTICATION */

body.auth-pending .shell,
body.auth-locked .shell {
  display: none !important;
}

body.authenticated .auth-screen {
  display: none !important;
}

.auth-screen {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 100vh;
  min-height: 100dvh;
  padding: 24px;

  background: var(--bg);
}

.auth-card {
  width: 100%;
  max-width: 430px;
  padding: 36px;

  border: 1px solid var(--border);
  border-radius: 20px;

  background: var(--panel);
  box-shadow: 0 14px 45px rgba(16, 39, 51, 0.07);
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 14px;

  margin-bottom: 36px;
}

.auth-logo {
  display: flex;
  align-items: center;
  justify-content: center;

  flex: 0 0 54px;
  width: 54px;
  height: 54px;

  border-radius: 15px;
  background: #127b70;
  color: #ffffff;

  font-size: 30px;
}

.auth-brand h1 {
  margin: 0;

  font-size: 25px;
  font-weight: 800;
}

.auth-brand p {
  margin: 4px 0 0;

  color: var(--muted);
  font-size: 12px;
}

.auth-card h2 {
  margin: 0 0 8px;
  font-size: 22px;
}

.auth-subtitle {
  margin-bottom: 27px;

  color: var(--muted);
  font-size: 13px;
}

.auth-card .field {
  margin-bottom: 17px;
}

.auth-card .field label {
  margin-bottom: 8px;
  font-size: 13px;
}

.auth-card .field input {
  padding: 13px 14px;
  background: var(--panel);
}

.auth-submit {
  width: 100%;
  margin-top: 8px;
  padding: 13px 18px;
}

.auth-submit:disabled {
  opacity: 0.6;
  cursor: wait;
}

.auth-message {
  min-height: 20px;
  margin: 10px 0;

  color: #168877;
  font-size: 12px;
  line-height: 1.5;
}

.auth-message.auth-error {
  color: #d45656;
}

.auth-switch {
  margin: 24px 0 0;

  color: var(--muted);
  font-size: 13px;
  text-align: center;
}

.auth-switch button {
  margin-left: 4px;
  padding: 0;

  border: 0;
  background: transparent;

  color: var(--accent);
  font-size: 13px;
  font-weight: 700;
}

/* 20. CLOUD STATUS */

.cloud-toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;

  gap: 14px;
  margin-bottom: 16px;
}

.cloud-status {
  color: #168877;
  font-size: 12px;
  font-weight: 600;
}

.cloud-status.sync-error {
  color: #d45656;
}

/* 21. STARTUP LOADING SCREEN */

.startup-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;

  display: flex;
  align-items: center;
  justify-content: center;

  background: var(--bg);
}

.startup-content {
  padding: 24px;
  text-align: center;
}

.startup-logo {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 68px;
  height: 68px;
  margin: 0 auto 18px;

  border-radius: 18px;
  background: #127b70;
  color: #ffffff;

  font-size: 38px;
}

.startup-content h2 {
  margin: 0 0 8px;
  font-size: 26px;
}

.startup-content p {
  margin: 0 0 24px;

  color: var(--muted);
  font-size: 13px;
}

.startup-spinner {
  width: 32px;
  height: 32px;
  margin: 0 auto;

  border: 3px solid rgba(18, 123, 112, 0.15);
  border-top-color: #127b70;
  border-radius: 50%;

  animation: startup-spin 0.8s linear infinite;
}

@keyframes startup-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 22. TABLET LAYOUT */

@media (max-width: 1050px) {
  .sidebar {
    width: 215px;
  }

  .content {
    padding: 26px;
  }

  .topbar {
    padding: 0 26px;
  }

  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

/* 23. ALLOCATION RESPONSIVENESS */

@media (max-width: 900px) {
  .allocation-grid {
    grid-template-columns: 1fr;
  }
}

/* 24. MOBILE LAYOUT */

@media (max-width: 700px) {
  :root {
    --card-gap: 12px;
  }

  .sidebar {
    position: fixed;
    top: 0;
    left: 0;

    z-index: 8;
    width: 249px;

    transform: translateX(-100%);
    transition: transform 0.2s ease;

    box-shadow: 0 0 50px #0002;
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .menu {
    display: inline-flex;
  }

  .topbar {
    height: 61px;
    padding: 0 16px;
  }

  .content {
    padding: 22px 15px;
  }

  .heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 17px;
  }

  .heading h1 {
    font-size: 26px;
  }

  .heading-actions {
    width: 100%;
    justify-content: space-between;
  }

  .heading-actions .primary {
    flex: 1;
  }

  .month-label {
    font-size: 12px;
  }

  .month-label input {
    width: 143px;
  }

  .cards {
    margin-bottom: 18px;
  }

  .stat {
    min-height: 139px;
    padding: 15px;
  }

  .stat-value {
    font-size: 19px;
  }

  .stat-foot {
    font-size: 10px;
  }

  .panel {
    padding: 16px;
  }

  #app > .panel + .panel {
    margin-top: 18px;
  }

  .panel-head {
    flex-direction: column;
    align-items: stretch;
  }

  .panel-head .secondary {
    width: 100%;
  }

  .dashboard-grid {
    gap: 16px;
  }

  .history-row {
    align-items: flex-start;
  }

  .table-wrap .data {
    min-width: 560px;
  }

  .data th,
  .data td {
    padding: 10px 7px;
    font-size: 12px;
  }

  .crumb {
    font-size: 11px;
  }

  .planning-total,
  .balance-row {
    flex-wrap: wrap;
    gap: 12px;
  }

  .planning-total strong,
  .balance-row b {
    overflow-wrap: anywhere;
  }

  .allocation-grid {
    gap: 12px;
  }

  .auth-screen {
    padding: 15px;
  }

  .auth-card {
    padding: 26px 22px;
  }

  .cloud-toolbar {
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .logout-btn {
    padding: 8px 11px;
  }
}

/* 25. SMALL MOBILE DEVICES */

@media (max-width: 600px) {
  .allocation-card {
    padding: 15px;
  }

  .allocation-amounts {
    gap: 8px;
  }

  .allocation-amounts strong {
    font-size: 12px;
  }

  .allocation-top h3 {
    font-size: 15px;
  }

  .allocation-status {
    font-size: 10px;
  }

  .allocation-bottom {
    line-height: 1.5;
  }
}

/* =========================================
   PENVORIA - iOS MOBILE APP NAVIGATION
   ========================================= */

/* Hidden on desktop */
.mobile-bottom-nav {
  display: none;
}

/* Mobile phone layout */
@media (max-width: 700px) {
  /* Hide the old hamburger navigation */
  #menuBtn {
    display: none;
  }

  /* Make header fit iPhone screens */
  .topbar {
    padding-left: max(16px, env(safe-area-inset-left));
    padding-right: max(16px, env(safe-area-inset-right));
    gap: 10px;
  }

  .crumb {
    min-width: 0;
    font-size: 11px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .top-actions {
    gap: 8px;
    flex-shrink: 0;
  }

  .logout-btn {
    padding: 8px 10px;
    font-size: 11px;
  }

  /* Leave space for bottom navigation */
  .content {
    padding-left: max(15px, env(safe-area-inset-left));
    padding-right: max(15px, env(safe-area-inset-right));

    padding-bottom: calc(110px + env(safe-area-inset-bottom));
  }

  /* Fixed bottom tab bar */
  .mobile-bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;

    z-index: 9;

    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: start;

    min-height: 66px;

    padding-top: 8px;
    padding-bottom: calc(8px + env(safe-area-inset-bottom));

    padding-left: max(6px, env(safe-area-inset-left));
    padding-right: max(6px, env(safe-area-inset-right));

    background: var(--panel);
    border-top: 1px solid var(--border);

    box-shadow: 0 -5px 24px rgba(16, 39, 51, 0.06);
  }

  /* Bottom navigation buttons */
  .mobile-nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    min-width: 0;
    min-height: 48px;
    gap: 4px;

    padding: 4px 2px;

    border: 0;
    border-radius: 10px;

    background: transparent;
    color: var(--muted);

    font-size: 10px;
    font-weight: 600;

    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  .mobile-nav-item svg {
    display: block;
    width: 21px;
    height: 21px;

    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .mobile-nav-item span {
    white-space: nowrap;
  }

  /* Selected page */
  .mobile-nav-item.active {
    color: var(--accent);
    background: var(--accent2);
    font-weight: 700;
  }

  /* Touch and keyboard accessibility */
  .mobile-nav-item:active {
    opacity: 0.7;
  }

  .mobile-nav-item:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }

  /* Hide navigation during login and loading */
  body.auth-pending .mobile-bottom-nav,
  body.auth-locked .mobile-bottom-nav {
    display: none !important;
  }

  /* Dark mode enhancement */
  body.dark .mobile-bottom-nav {
    box-shadow: 0 -5px 24px rgba(0, 0, 0, 0.15);
  }
}

/* ==========================================
   PENVORIA - iOS MODAL
   Clean, keyboard-aware mobile form
   ========================================== */

@media (max-width: 700px) {
  /* Prevent background scrolling */
  body.modal-open {
    overflow: hidden;
    overscroll-behavior: none;
  }

  /* Modal overlay */
  #overlay {
    position: fixed;
    z-index: 100;

    top: var(--modal-visual-top, 0px);
    left: 0;
    right: 0;
    bottom: auto;

    width: 100%;
    height: var(--modal-visual-height, 100dvh);

    display: flex;
    justify-content: center;
    align-items: flex-end;

    padding: 0;
    margin: 0;

    overflow: hidden;
    overscroll-behavior: contain;

    background: rgba(8, 22, 32, 0.65);
  }

  /* Single scrolling container */
  #overlay .modal {
    display: block;
    flex: 0 1 auto;

    width: 100%;
    max-width: 500px;
    min-width: 0;

    height: auto;
    max-height: calc(100% - 8px);

    margin: 0;
    padding: 16px 16px max(12px, env(safe-area-inset-bottom));

    background: var(--panel);
    color: var(--text);

    border-radius: 20px 20px 0 0;

    overflow-x: hidden;
    overflow-y: auto;

    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;

    /* Hide visual scrollbar */
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  #overlay .modal::-webkit-scrollbar {
    display: none;
    width: 0;
  }

  /* Modal heading */
  #overlay .modal-head {
    position: static;

    display: flex;
    align-items: center;
    justify-content: space-between;

    margin: 0 0 12px;
    padding: 0;

    background: var(--panel);
  }

  #overlay .modal-head h2 {
    margin: 0;

    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
  }

  #overlay #closeModal {
    flex-shrink: 0;
    width: 36px;
    height: 36px;
  }

  /* Form layout */
  #entryForm {
    display: block;

    width: 100%;
    height: auto;
    min-width: 0;

    overflow: visible;
  }

  /* No nested field scrolling */
  #formFields {
    display: block;

    width: 100%;
    max-width: 100%;
    min-width: 0;

    height: auto;
    min-height: 0;

    margin: 0;
    padding: 0;

    overflow: visible !important;
  }

  /* Compact fields */
  #formFields .field {
    display: grid;
    gap: 5px;

    width: 100%;
    min-width: 0;

    margin: 0 0 11px;
    padding: 0;
  }

  #formFields .field label {
    display: block;

    width: 100%;
    margin: 0;

    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }

  /* Inputs */
  #formFields input,
  #formFields select,
  #formFields textarea {
    display: block;

    width: 100%;
    max-width: 100%;
    min-width: 0;

    min-height: 44px;
    margin: 0;
    padding: 9px 12px;

    font-size: 16px !important;
    line-height: 1.35;

    box-sizing: border-box;

    border: 1px solid var(--border);
    border-radius: 10px;

    background: var(--bg);
    color: var(--text);

    transform: none !important;
  }

  #formFields input[type="date"] {
    min-width: 0;
    max-width: 100%;
  }

  /* Form buttons */
  #overlay .modal-actions {
    position: sticky;
    bottom: 0;
    z-index: 2;

    display: flex;
    gap: 10px;

    width: 100%;
    margin: 8px 0 0;
    padding: 10px 0 0;

    background: var(--panel);
    border-top: 1px solid var(--border);
  }

  #overlay .modal-actions button {
    flex: 1;

    min-width: 0;
    min-height: 44px;

    padding: 9px 12px;

    font-size: 14px;
    font-weight: 700;
  }
}

/* =========================================
   MOBILE NAVIGATION VISIBILITY
   ========================================= */

@media (max-width: 700px) {
  /* Hide navigation only while the modal is visible */
  body:has(#overlay:not(.hidden)) .mobile-bottom-nav {
    visibility: hidden;
  }

  /* Restore navigation immediately after closing */
  body:has(#overlay.hidden) .mobile-bottom-nav {
    visibility: visible;
    opacity: 1;
    pointer-events: auto;
  }
}

/* ==========================================
   PENVORIA - BACKUP BUTTON
   ========================================== */

.backup-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 8px 14px;

  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

/* ==========================================
   CATEGORY ALLOCATION WARNINGS
   ========================================== */

.allocation-status.approaching {
  background: rgba(217, 154, 50, 0.14);
  color: #b77b1f;
}

.allocation-inline-alert {
  margin: 13px 0 0;
  padding: 10px 12px;

  border-radius: 9px;

  font-size: 12px;
  line-height: 1.5;
}

.allocation-inline-alert.approaching {
  background: rgba(217, 154, 50, 0.12);
  color: #b77b1f;
}

.allocation-inline-alert.critical {
  background: rgba(212, 98, 98, 0.12);
  color: var(--danger);
}

body.dark .allocation-status.approaching,
body.dark .allocation-inline-alert.approaching {
  color: #f0bb64;
}

/* ==========================================
   PENVORIA - STABLE iPHONE PWA NAVIGATION
   Scroll content separately from bottom nav
   ========================================== */

@media (max-width: 700px) and (display-mode: standalone) {
  /* Stop the page itself from scrolling */
  html:has(body.authenticated) {
    height: 100%;
    overflow: hidden;
  }

  body.authenticated {
    display: flex;
    flex-direction: column;

    width: 100%;
    height: 100dvh;
    min-height: 0;

    overflow: hidden;
  }

  /* App shell fills space above navigation */
  body.authenticated .shell {
    flex: 1 1 auto;

    height: auto;
    min-height: 0;

    overflow: hidden;
  }

  /* Only the main content scrolls */
  body.authenticated .main {
    flex: 1 1 auto;

    height: 100%;
    min-height: 0;

    overflow-x: hidden;
    overflow-y: auto;

    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
  }

  /* Navigation is no longer fixed to viewport */
  body.authenticated .mobile-bottom-nav {
    position: relative;

    top: auto;
    bottom: auto;
    left: auto;
    right: auto;

    flex: 0 0 auto;
    width: 100%;

    transform: none;
    -webkit-transform: none;
  }

  /* Navbar no longer overlaps page content */
  body.authenticated .content {
    padding-bottom: 20px;
  }
}

/* ==========================================
   PENVORIA - iPHONE MODAL SCROLL LOCK
   ========================================== */

@media (max-width: 700px) and (display-mode: standalone) {
  /* Lock background while entry form is open */
  body.authenticated.modal-open .main {
    overflow-x: hidden !important;
    overflow-y: hidden !important;

    overscroll-behavior: none;
    -webkit-overflow-scrolling: auto;

    touch-action: none;
  }

  /* Keep the app shell from scrolling */
  body.authenticated.modal-open .shell {
    overflow: hidden;
  }

  /* Hide bottom navigation while editing */
  body.authenticated.modal-open .mobile-bottom-nav {
    visibility: hidden !important;
    pointer-events: none !important;
  }

  /* Stop scroll gestures escaping the overlay */
  body.authenticated.modal-open #overlay {
    overscroll-behavior: none;
  }

  /* Form remains independently scrollable */
  body.authenticated.modal-open #overlay .modal {
    overflow-x: hidden;
    overflow-y: auto;

    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
  }
}

/* ==========================================
   PENVORIA - iOS MODAL SCROLL GUARD
   ========================================== */

@media (max-width: 700px) and (display-mode: standalone) {
  html.entry-scroll-locked,
  html.entry-scroll-locked body {
    overflow: hidden !important;
    overscroll-behavior: none;
  }

  /* Lock only the background scroll container */
  html.entry-scroll-locked .main {
    overflow: hidden !important;
    overscroll-behavior: none;
    touch-action: none;
  }

  /* Prevent scroll chaining behind the form */
  html.entry-scroll-locked #overlay {
    overscroll-behavior: none;
  }

  /* Keep the entry form independently scrollable */
  html.entry-scroll-locked #overlay .modal {
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;

    overscroll-behavior: contain;
    touch-action: pan-y;
  }

  /* Do not expose navigation during editing */
  html.entry-scroll-locked .mobile-bottom-nav {
    visibility: hidden !important;
    pointer-events: none !important;
  }
}

/* Five equally sized iPhone navigation tabs */
@media (max-width: 700px) {
  .mobile-bottom-nav {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .mobile-nav-item {
    font-size: 9px;
  }
}


/* iPhone tab-bar stability and compact secondary navigation */
@media (max-width: 700px) {
  .mobile-bottom-nav {
    isolation: isolate;
  }
  .mobile-more-menu[hidden] { display: none !important; }
  .mobile-more-menu {
    position: absolute;
    bottom: calc(100% + 8px);
    right: max(8px, env(safe-area-inset-right));
    left: auto;
    z-index: 11;
    display: grid;
    width: min(260px, calc(100vw - 24px));
    gap: 4px;
    padding: 8px;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 13px;
    box-shadow: 0 10px 28px rgba(0,0,0,.18);
  }
  .mobile-more-menu button {
    display: block;
    width: 100%;
    min-height: 44px;
    text-align: left;
    border: none;
    border-radius: 9px;
    padding: 10px 13px;
    background: transparent;
    color: var(--text);
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }
  .mobile-more-menu button.active {
    color: var(--accent);
    background: var(--accent2);
  }
  .mobile-more-menu button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }
}
@media (max-width: 700px) and (display-mode: standalone) {
  /* 100svh avoids WebKit dynamic toolbar/visual viewport height shifts. */
  html:has(body.authenticated) {
    width: 100%;
    height: 100%;
    overscroll-behavior: none;
  }
  body.authenticated {
    height: 100svh;
    max-height: 100svh;
    overscroll-behavior: none;
  }
  body.authenticated .shell {
    min-height: 0;
  }
  body.authenticated .main {
    overscroll-behavior-y: none;
  }
  body.authenticated .mobile-bottom-nav {
    flex-shrink: 0;
    bottom: auto;
    margin-top: auto;
    padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  }
}
``````

### `sw.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/sw.js)

``````javascript
"use strict";

// Change this value for each future PWA release.
const CACHE_NAME = "penvoria-shell-beta-mobile-nav-01";
const CACHE_PREFIX = "penvoria-shell-";

const OFFLINE_URL = new URL("./offline.html", self.registration.scope).href;

// Only public, same-origin application files.
// Never cache Supabase responses or financial data.
const STATIC_FILES = new Set([
  "theme.js",
  "style.css",
  "features.css",
  "recurring.css",
  "bills-calendar.css",
  "savings-goals.css",
  "spending-insights.css",
  "config.js",
  "app.js",
  "features.js",
  "recurring.js",
  "bills-calendar.js",
  "bills-calendar-ui.js",
  "savings-goals-model.js",
  "savings-goals.js",
  "mobile-more-nav.js",
  "spending-insights-model.js",
  "spending-insights-ui.js",
  "recurring-groups.js",
  "upcoming-bills.js",
  "cloud.js",
  "conflict-recovery.js",
  "export.js",
  "report-range.js",
  "pwa.js",
  "favicon.svg",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "modal-scroll-lock.js",
  "month-delete-safety.js",
  "history-month-delete.js",
  "cloud-refresh.js",
  "entry-date-picker.js",
  "entry-date-picker.css",
  "budget-month-picker.js",
  "budget-month-picker.css",
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await cache.add(OFFLINE_URL);

      // Wait for user approval before activating updates.
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();

      await Promise.all(
        names
          .filter(
            (name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME,
          )
          .map((name) => caches.delete(name)),
      );

      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "PENVORIA_APPLY_UPDATE") {
    void self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // No third-party or Supabase request interception.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Navigation requires network access.
  // Offline navigation shows an explanatory page.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          return await fetch(request);
        } catch {
          const offline = await caches.match(OFFLINE_URL);

          return (
            offline ||
            new Response("Penvoria is offline", {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8",
              },
            })
          );
        }
      })(),
    );

    return;
  }

  // Cache only known public static assets.
  const scopePath = new URL(self.registration.scope).pathname;

  if (!url.pathname.startsWith(scopePath)) {
    return;
  }

  const relative = url.pathname.slice(scopePath.length);

  if (!STATIC_FILES.has(relative)) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);

        if (response.ok && response.type === "basic") {
          const cache = await caches.open(CACHE_NAME);

          await cache.put(request, response.clone());
        }

        return response;
      } catch {
        return (await caches.match(request)) || Response.error();
      }
    })(),
  );
});
``````

### `tests/bills-calendar.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/bills-calendar.test.cjs)

``````javascript
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { shiftMonth, daysBetween, buildCalendar, getReminders, overviewReminders } = require("../bills-calendar.js");

const bill = (overrides = {}) => ({
  id:"rent", title:"Rent", dueDate:"2026-11-10",
  amount:1000, remaining:1000, status:"upcoming", timing:"scheduled", ...overrides,
});

test("calendar uses Monday-first weekday positions", () => {
  const november=buildCalendar("2026-11", []);
  assert.equal(november.offset, 6);
  assert.equal(november.days.length,30);
  assert.equal(november.days[0].date,"2026-11-01");
  assert.equal(november.days[29].date,"2026-11-30");
});
test("leap February and December-to-January rollover", () => {
  assert.equal(buildCalendar("2028-02", []).days.length,29);
  assert.equal(buildCalendar("2026-02", []).days.length,28);
  assert.equal(shiftMonth("2026-12",1),"2027-01");
  assert.equal(shiftMonth("2027-01",-1),"2026-12");
});
test("multiple bills on same day are grouped without changing them", () => {
  const source=[bill(),bill({id:"phone",title:"Phone",amount:100})];
  const original=JSON.stringify(source);
  const model=buildCalendar("2026-11",source);
  assert.equal(model.days[9].bills.length,2);
  assert.equal(model.days[8].bills.length,0);
  assert.equal(model.days[9].mark,"scheduled");
  assert.equal(JSON.stringify(source),original);
});
test("paid and partly paid markers derive from expense-linked status", () => {
  const full=buildCalendar("2026-11",[bill({status:"paid",remaining:0})]);
  const partial=buildCalendar("2026-11",[bill({status:"partial",remaining:400})]);
  const late=buildCalendar("2026-11",[bill({status:"partial",timing:"date-passed"})]);
  assert.equal(full.days[9].mark,"paid");
  assert.equal(partial.days[9].mark,"partial");
  assert.equal(late.days[9].mark,"overdue");
});
test("reminders omit paid and items more than seven days away", () => {
  const result=getReminders([
    bill({status:"paid",remaining:0}),
    bill({id:"soon",dueDate:"2026-11-16"}),
    bill({id:"later",dueDate:"2026-11-17"})
  ],"2026-11-09");
  assert.deepEqual(result.map(x=>x.id),["soon"]);
  assert.equal(result[0].daysUntil,7);
});
test("late and partially paid bills are eligible reminders", () => {
  const result=getReminders([
    bill({id:"late",dueDate:"2026-11-04",status:"overdue"}),
    bill({id:"partial",dueDate:"2026-11-09",status:"partial",remaining:120}),
    bill({id:"tomorrow",dueDate:"2026-11-10"})
  ],"2026-11-09");
  assert.deepEqual(result.map(x=>x.id),["late","partial","tomorrow"]);
  assert.deepEqual(result.map(x=>x.reminder),["overdue","today","soon"]);
});
test("seven-day reminders include next-month dates", () => {
  assert.equal(daysBetween("2026-12-03","2026-11-29"),4);
  assert.equal(getReminders([bill({dueDate:"2026-12-03"})],"2026-11-29").length,1);
});
test("invalid calendar and reminder inputs are safe", () => {
  assert.equal(buildCalendar("2026-13",[]).days.length,0);
  assert.deepEqual(getReminders(null,"2026-11-09"),[]);
  assert.deepEqual(getReminders([bill({dueDate:"2026-02-31"})],"2026-11-09"),[]);
  assert.equal(daysBetween("2026-02-31","2026-11-09"),null);
});
test("v1.5 calendar is read-only and loaded with existing recurring integration", () => {
  const root=path.join(__dirname,"..");
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const worker=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  const recurring=fs.readFileSync(path.join(root,"recurring.js"),"utf8");
  const ui=fs.readFileSync(path.join(root,"bills-calendar-ui.js"),"utf8");
  assert.match(recurring,/getMonthBillSchedule\(monthKey\)/);
  assert.match(ui,/previousRender/);
  assert.match(ui,/data-bc-date/);
  assert.match(ui,/root\.querySelector\("#bc-selected"\)/);
  assert.match(recurring,/data-pr-open/);
  assert.doesNotMatch(ui,/function remindersHTML\(/);
  assert.doesNotMatch(ui,/class="panel bc-reminders"/);
  assert.match(recurring,/overviewReminders\(/);
  assert.match(recurring,/Due soon next month/);
  assert.doesNotMatch(ui,/queueSave\(|\.insert\(|\.update\(/);
  for(const asset of ["bills-calendar.js","bills-calendar-ui.js","bills-calendar.css"]) {
    assert.ok(html.includes(asset));
    assert.ok(worker.includes(asset));
  }
});


test("the Overview prioritizes overdue and due-soon bills without duplication", () => {
  const bills = [
    bill({id:"paid",status:"paid",remaining:0,dueDate:"2026-11-01"}),
    bill({id:"far",dueDate:"2026-11-28"}),
    bill({id:"soon",dueDate:"2026-11-11"}),
    bill({id:"late",dueDate:"2026-11-02",status:"overdue",timing:"date-passed"}),
  ];
  const result=overviewReminders(bills,[],"2026-11-09",3);
  assert.deepEqual(result.current.map(x=>x.id),["late","soon","far"]);
  assert.equal(result.remainingCurrent,1);
  assert.equal(result.alerts.length,2);
  assert.deepEqual(result.nextMonth,[]);
});

test("the merged Overview keeps next-month reminders inside its single section", () => {
  const current=[bill({id:"nov",dueDate:"2026-11-30"})];
  const next=[bill({id:"dec",dueDate:"2026-12-03"})];
  const r=overviewReminders(current,next,"2026-11-29",3);
  assert.deepEqual(r.current.map(x=>x.id),["nov"]);
  assert.deepEqual(r.nextMonth.map(x=>x.id),["dec"]);
  assert.equal(r.alerts.length,2);
});

test("paid bills do not trigger attention reminders", () => {
  const r=overviewReminders([bill({status:"paid",remaining:0})],[],"2026-11-09",3);
  assert.equal(r.alerts.length,0);
  assert.equal(r.current.length,1);
});

test("Overview grouping never mutates original payment records or bill order", () => {
  const source=[bill({id:"later",dueDate:"2026-11-30"}),bill({id:"urgent",dueDate:"2026-11-10"})];
  const before=JSON.stringify(source);
  overviewReminders(source,[],"2026-11-09",3);
  assert.equal(JSON.stringify(source),before);
});


test("calendar displays near Recurring header and marks paid/partial/overdue", () => {
  const path = require("node:path"), fs = require("node:fs");
  const root = path.join(__dirname,"..");
  const ui = fs.readFileSync(path.join(root,"bills-calendar-ui.js"),"utf8");
  const css = fs.readFileSync(path.join(root,"bills-calendar.css"),"utf8");
  assert.match(ui,/pr-panel > \.panel-head/);
  assert.match(ui,/bc-legend/);
  assert.match(ui,/bc-day-count/);
  assert.match(ui,/aria-pressed/);
  assert.match(css,/bc-day\[data-bc-mark="paid"\]/);
  assert.match(css,/bc-day\[data-bc-mark="overdue"\]/);
  assert.match(css,/bc-day\[data-bc-mark="partial"\]/);
});

test("old duplicate Bill Reminders section is not generated", () => {
  const fs = require("node:fs"), path = require("node:path");
  const root = path.join(__dirname,"..");
  const ui = fs.readFileSync(path.join(root,"bills-calendar-ui.js"),"utf8");
  assert.doesNotMatch(ui, /function remindersHTML\(/);
  assert.match(ui, /root\.querySelector\("\.bc-reminders"\)\?\.remove\(\)/);
});
``````

### `tests/cloud-write-safety.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/cloud-write-safety.test.cjs)

``````javascript
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../cloud.js"), "utf8");

function loadWriter(client) {
  const start = source.indexOf("async function writeMonth(");
  const end = source.indexOf("/* ==========================================\n   6. AUTOMATIC RETRY", start);
  assert.ok(start >= 0 && end > start, "Must locate actual cloud writer");
  const context = { __mockCloud: { client } };
  return vm.runInNewContext(
    "const cloud = __mockCloud;\n" + source.slice(start, end) + "\nwriteMonth;",
    context
  );
}

test("existing-month write must match user, month and base revision", async () => {
  const filters = [];
  const chain = {
    update: data => { filters.push(["update", data]); return chain; },
    eq: (k,v) => { filters.push([k,v]); return chain; },
    select: () => chain,
    maybeSingle: async () => ({data:{revision:"r2"},error:null})
  };
  const writer = loadWriter({from: table => {
    assert.equal(table,"monthly_budgets"); return chain;
  }});
  const result = await writer("2026-11",{data:{income:[]},baseRevision:"r1"},"owner-a");
  assert.equal(result.revision,"r2");
  assert.ok(filters.some(([k,v]) => k==="user_id" && v==="owner-a"));
  assert.ok(filters.some(([k,v]) => k==="month" && v==="2026-11-01"));
  assert.ok(filters.some(([k,v]) => k==="revision" && v==="r1"));
});

test("zero matching rows is a sync conflict, never a successful save", async () => {
  const chain={
    update:()=>chain,eq:()=>chain,select:()=>chain,
    maybeSingle:async()=>({data:null,error:null})
  };
  const result=await loadWriter({from:()=>chain})(
    "2026-11",{data:{expenses:[{amount:5}]},baseRevision:"old"},"owner-a");
  assert.equal(result.conflict,true);
});

test("duplicate insert from another device is handled as a conflict", async () => {
  const chain={
    insert:()=>chain,select:()=>chain,
    single:async()=>({data:null,error:{code:"23505"}})
  };
  const result=await loadWriter({from:()=>chain})(
    "2026-11",{data:{},baseRevision:null},"owner-a");
  assert.equal(result.conflict,true);
});

test("conflict recovery requires comparison of cloud revisions and preserves drafts", () => {
  const recovery=fs.readFileSync(path.join(__dirname,"../conflict-recovery.js"),"utf8");
  assert.match(recovery,/snapshot\.cloudRevision/);
  assert.match(recovery,/localToken/);
  assert.match(recovery,/writeMonth\(/);
  assert.match(recovery,/remainingDrafts/);
  assert.match(source,/cloud\.conflicts\.add\(key\)/);
  assert.match(source,/storeDrafts\(\)/);
});
``````

### `tests/finance.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/finance.test.cjs)

``````javascript
"use strict";
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), vm = require("node:vm"), path = require("node:path");
const s = fs.readFileSync(path.join(__dirname,"..","app.js"),"utf8");
const extract = (start,end) => {
  const a=s.indexOf(start), b=s.indexOf(end,a+start.length);
  assert.ok(a>=0 && b>a,"Production section missing: "+start);
  return s.slice(a,b);
};
const code=[extract("const CATEGORIES =","function load()"),extract("function categoryOf(","// DISPLAY HELPERS"),extract("function previousMonthKey(","function copyPreviousMonthPlanning()"),"globalThis.finance={totals,previousMonthKey,moveEntryDateToMonth};"].join("\n");
const finance=vm.runInNewContext(code,{});
const blank=()=>({income:[],needs:[],expenses:[],savings:[]});
test("empty month is zero",()=>{const v=finance.totals(blank());assert.equal(v.cashRemainder,0);assert.equal(v.spendingBudget,0);});
test("plans, actual cash and overspending are distinct",()=>{
const r={income:[{amount:5000,received:4000}],needs:[{category:"Rent / Housing",amount:2000},{category:"Groceries",amount:700}],expenses:[{category:"Rent / Housing",amount:1500},{category:"Groceries",amount:900},{category:"Transport / Fuel",amount:300}],savings:[{amount:1000,transferred:600}]};
const v=finance.totals(r);
assert.equal(v.cashRemainder,700);assert.equal(v.spendingBudget,1300);assert.equal(v.overBudget,200);assert.equal(v.otherActual,500);assert.equal(v.remaining,800);
});
test("same category allocations combine",()=>{const r=blank();r.income.push({amount:2000});r.needs.push({category:"Groceries",amount:400},{category:"Groceries",amount:600});r.expenses.push({category:"Groceries",amount:1250});const v=finance.totals(r);assert.equal(v.categoryBudgets.length,1);assert.equal(v.overBudget,250);});
test("year rollover and leap month date clamping",()=>{assert.equal(finance.previousMonthKey("2026-01"),"2025-12");assert.equal(finance.moveEntryDateToMonth("2026-01-31","2024-02"),"2024-02-29");});
``````

### `tests/mobile-navigation.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/mobile-navigation.test.cjs)

``````javascript
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root,name),"utf8");

test("mobile bottom navigation keeps five primary tabs and provides all pages",()=>{
 const html=read("index.html");
 const views=[...html.matchAll(/data-mobile-view="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(views,["dashboard","planning","spending","goals","insights","history","recurring"]);
 assert.match(html,/id="mobileMoreButton"/);
 assert.match(html,/id="mobileMoreMenu"[^>]+hidden/);
 assert.match(html,/aria-expanded="false"/);
});

test("new navigation code is registered, cached, and keeps desktop sidebar intact",()=>{
 const html=read("index.html"),sw=read("sw.js"),app=read("app.js"),js=read("mobile-more-nav.js");
 assert.match(html,/src="mobile-more-nav\.js"/);
 assert.ok(html.indexOf('src="app.js"')<html.indexOf('src="mobile-more-nav.js"'));
 assert.ok(sw.includes('"mobile-more-nav.js"'));
 for(const view of ["goals","insights","history","recurring"]) assert.ok(html.includes('data-view="'+view+'"'));
 assert.match(app,/button\.dataset\.mobileView/);
 assert.match(js,/secondaryViews\.has\(view\)/);
 assert.match(js,/aria-current/);
 assert.match(js,/event\.key === "Escape"/);
});

test("standalone bar stays outside the scroll area and uses stable viewport height",()=>{
 const css=read("style.css");
 assert.match(css,/body\.authenticated\s*\{\s*height:\s*100svh;/);
 assert.match(css,/body\.authenticated \.mobile-bottom-nav\s*\{[\s\S]*?flex-shrink: 0;/);
 assert.match(css,/\.mobile-more-menu\[hidden\] \{ display: none !important; \}/);
 assert.match(css,/env\(safe-area-inset-bottom/);
});
``````

### `tests/month-delete-safety.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/month-delete-safety.test.cjs)

``````javascript
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {inspect, requireSafe} = require("../month-delete-safety.js");

test("month without goals remains eligible for existing deletion checks", () => {
  const months = {"2026-10": {savings:[{amount:10}]}};
  assert.deepEqual(inspect(months,"2026-10"), {
    allowed:true,goalCount:0,linkedTransfers:0,linkedMonths:[]
  });
  assert.doesNotThrow(() => requireSafe(months,"2026-10"));
});
test("a goal created in the month blocks deletion even with no transfers", () => {
  const months = {"2026-10": {goals:[{id:"g1",title:"Trip",target:1000}]}};
  assert.equal(inspect(months,"2026-10").allowed,false);
  assert.throws(() => requireSafe(months,"2026-10"),/Deletion blocked/);
});
test("archived goal still blocks deletion", () => {
  const months = {"2026-10": {goals:[{id:"g1",archived:true}]}};
  assert.equal(inspect(months,"2026-10").goalCount,1);
  assert.throws(() => requireSafe(months,"2026-10"),/Archiving/);
});
test("later linked transfers are counted without mutation", () => {
  const months = {
    "2026-10":{goals:[{id:"g1"}], savings:[{goalId:"g1",transferred:5}]},
    "2026-11":{savings:[{goalId:"g1",transferred:10},{goalId:"other",transferred:20}]},
    "2026-12":{savings:[{goalId:"g1",transferred:3}]}
  };
  const before = JSON.stringify(months);
  assert.deepEqual(inspect(months,"2026-10"), {
    allowed:false,goalCount:1,linkedTransfers:3,linkedMonths:["2026-10","2026-11","2026-12"]
  });
  assert.equal(JSON.stringify(months),before);
});
test("goal definitions lacking IDs still prevent accidental deletion", () => {
  const months={"2026-10":{goals:[{title:"Legacy goal"}]}};
  assert.throws(() => requireSafe(months,"2026-10"),/1 savings goal/);
});
test("delete workflow guards both local and freshly fetched cloud record", () => {
  const base=path.join(__dirname,"..");
  const deletion=fs.readFileSync(path.join(base,"history-month-delete.js"),"utf8");
  const index=fs.readFileSync(path.join(base,"index.html"),"utf8");
  const worker=fs.readFileSync(path.join(base,"sw.js"),"utf8");
  assert.match(deletion,/PenvoriaMonthDeleteSafety\.requireSafe\(state\.months, key\)/);
  assert.match(deletion,/PenvoriaMonthDeleteSafety\.requireSafe\(\s*\{ \[key\]: remote\.data \}, key/);
  assert.match(deletion,/\.select\("revision,data"\)/);
  assert.ok(index.indexOf('src="month-delete-safety.js"') < index.indexOf('src="history-month-delete.js"'));
  assert.match(worker,/"month-delete-safety\.js"/);
});
``````

### `tests/recurring-groups.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/recurring-groups.test.cjs)

``````javascript
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { groupKey, groupRecurringTemplates } = require("../recurring-groups.js");
const templates = () => [
  { id: "utility", title: "Utility Bills", entry_type: "expenses", active: true },
  { id: "phone", title: "Phone Bill", entry_type: "needs", active: true },
  { id: "salary", title: "Salary", entry_type: "income", active: true },
  { id: "travel", title: "Travel", entry_type: "savings", active: true },
];
test("all four recurring types remain visible in distinct groups", () => {
  const result = groupRecurringTemplates(templates());
  assert.deepEqual(result.map(g => g.title), [
    "Bills & Payments", "Expected Income", "Planned Savings", "Other Allocations"
  ]);
  assert.deepEqual(result.map(g => g.items.map(t => t.title)), [
    ["Utility Bills"], ["Salary"], ["Travel"], ["Phone Bill"]
  ]);
});
test("Needs allocation does not silently become a payable bill", () => {
  assert.equal(groupKey("needs"), "allocations");
  assert.equal(groupKey("expenses"), "bills");
  assert.equal(groupKey("income"), "income");
  assert.equal(groupKey("savings"), "savings");
});
test("paused and not-yet-started templates stay in their group", () => {
  const result = groupRecurringTemplates([
    { id: "paused", entry_type: "needs", active: false },
    { id: "future", entry_type: "income", start_month: "2027-05-01", active: true }
  ]);
  assert.equal(result.reduce((n,g) => n+g.items.length,0),2);
  assert.equal(result[3].items[0].id,"paused");
  assert.equal(result[1].items[0].id,"future");
});
test("grouping preserves every template and its original data", () => {
  const input = templates(), before = JSON.stringify(input);
  const result = groupRecurringTemplates(input);
  assert.equal(JSON.stringify(input),before);
  assert.equal(result[3].items[0],input[1]);
});
test("legacy types remain accessible rather than vanishing", () => {
  const result = groupRecurringTemplates([{ id:"legacy", entry_type:"unknown" }]);
  assert.equal(result[3].items[0].id,"legacy");
});
test("empty and malformed collections remain safe", () => {
  assert.deepEqual(groupRecurringTemplates(null).map(g=>g.items.length),[0,0,0,0]);
  assert.deepEqual(groupRecurringTemplates([null,false]).map(g=>g.items.length),[0,0,0,0]);
});
test("grouped page preserves template management and bill payment controls", () => {
  const root=path.join(__dirname,"..");
  const recurring=fs.readFileSync(path.join(root,"recurring.js"),"utf8");
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const worker=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  assert.match(recurring,/group\.items\.map\(rowHTML\)/);
  assert.match(recurring,/upcomingBillsHTML\(false\)/);
  for (const action of ["edit","post","toggle","delete"]) assert.ok(recurring.includes("data-pr-"+action));
  assert.match(html,/recurring-groups\.js/);
  assert.match(worker,/recurring-groups\.js/);
});
``````

### `tests/safety.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/safety.test.cjs)

``````javascript
"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const get=p=>fs.readFileSync(path.join(root,p),"utf8");
test("private backup no longer tracked in current tree",()=>{assert.match(get(".gitignore"),/penvoria-backup-\*\.json/);assert.equal(fs.existsSync(path.join(root,"penvoria-backup-2026-10-26.json")),false);});
test("monthly writes and deletes check revisions",()=>{assert.match(get("cloud.js"),/\.eq\("revision", draft\.baseRevision\)/);assert.match(get("history-month-delete.js"),/\.eq\("revision", expectedRevision\)/);});
test("monthly sync protects unsaved drafts",()=>{const s=get("cloud-refresh.js");assert.match(s,/cloud\.syncing/);assert.match(s,/cloud\.conflicts\.size/);assert.match(s,/Object\.keys\(cloud\.drafts\)\.length/);});
test("recurring synchronization protects forms",()=>{const s=get("recurring.js");assert.match(s,/syncRecurringTemplates/);assert.match(s,/selectedId !== "closed"/);});

test("entry calendar preserves form date and month constraints",()=>{const js=get("entry-date-picker.js");assert.match(js,/name="date"/);assert.match(js,/input\.type = "hidden"/);assert.match(js,/input\.value = value/);assert.match(js,/dispatchEvent\(new Event\("change"/);assert.match(js,/dateInMonth\(value, monthKey, lastDay\)/);const page=get("index.html");assert.match(page,/entry-date-picker\.js/);assert.match(page,/entry-date-picker\.css/);});

test("themed budget month selector retains the existing app month-change handler",()=>{
  const js=get("budget-month-picker.js");
  const app=get("app.js");
  const page=get("index.html");
  const worker=get("sw.js");
  assert.match(js,/input\.dispatchEvent\(new Event\("change"/);
  assert.match(js,/isValidMonth\(key\)/);
  assert.match(js,/input\.type = "hidden"/);
  assert.match(js,/displayedYear \+ Number\(yearNav\.dataset\.bmNav\)/);
  assert.match(app,/window\.PenvoriaBudgetMonthPicker\?\.sync\(month\)/);
  assert.match(app,/#monthPicker"\)\.onchange/);
  assert.match(page,/budget-month-picker\.js/);
  assert.match(page,/budget-month-picker\.css/);
  assert.match(worker,/"budget-month-picker\.js"/);
});
``````

### `tests/savings-goals-linked.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/savings-goals-linked.test.cjs)

``````javascript
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {collectGoals,linkedTransactions,goalProgress}=require("../savings-goals-model.js");

const sample=()=>({
 "2026-10":{goals:[{id:"trip",title:"Sri Lanka Trip",target:18000,archived:true}],savings:[{id:"a",goalId:"trip",title:"Bank transfer",amount:5000,transferred:4000,date:"2026-10-09"}]},
 "2026-11":{savings:[{id:"b",goalId:"trip",title:"November plan",amount:3000,transferred:0,date:"2026-11-10"},{id:"c",goalId:"other",transferred:100}]},
 "2026-12":{savings:[{id:"d",goalId:"trip",title:"Final",amount:2500,transferred:2200,date:"2026-12-01"}]}
});

test("linked entries display all saved records including planned-only entries",()=>{
 const data=sample(),goal=collectGoals(data)[0],before=JSON.stringify(data);
 const rows=linkedTransactions(goal,data);
 assert.equal(rows.length,3);
 assert.deepEqual(rows.map(x=>x.id),["d","b","a"]);
 assert.equal(rows.find(x=>x.id==="b").transferred,0);
 assert.equal(rows.find(x=>x.id==="a").planned,5000);
 assert.equal(goalProgress(goal,data).transferred,6200);
 assert.equal(JSON.stringify(data),before);
});
test("unrelated transactions and invalid entries are ignored",()=>{
 const data=sample();
 data["2026-11"].savings.push(null,{goalId:"trip",title:"Bad date",transferred:"bad",date:"2026-11-31"});
 const rows=linkedTransactions(collectGoals(data)[0],data);
 assert.equal(rows.length,4);
 assert.equal(rows.find(x=>x.title==="Bad date").date,null);
 assert.equal(rows.find(x=>x.title==="Bad date").transferred,0);
 assert.equal(rows.some(x=>x.id==="c"),false);
});
test("deleted goal is hidden normally but retained for restoration and history",()=>{
 const data=sample();
 data["2026-10"].goals[0].deleted=true;
 assert.equal(collectGoals(data).length,0);
 const restored=collectGoals(data,null,true);
 assert.equal(restored.length,1);
 assert.equal(restored[0].archived,true);
 assert.equal(linkedTransactions(restored[0],data).length,3);
 assert.equal(data["2026-12"].savings[0].goalId,"trip");
 data["2026-10"].goals[0].deleted=false;
 assert.equal(collectGoals(data).length,1);
});
test("UI provides recoverable deletion and keeps existing savings goal links editable",()=>{
 const source=fs.readFileSync(path.join(__dirname,"../savings-goals.js"),"utf8");
 assert.match(source,/data-pg-delete/);
 assert.match(source,/data-pg-undelete/);
 assert.match(source,/linkedTransactions\(g,state\.months/);
 assert.match(source,/item\.deleted=deleting/);
 assert.match(source,/list\(true\)\.find\(x=>x\.id===id\)/);
 assert.match(source,/entryId&&state\.months/);
});
``````

### `tests/savings-goals.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/savings-goals.test.cjs)

``````javascript
"use strict";
(function goalTests(){
 const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
 const {collectGoals,goalProgress,validDate}=require("../savings-goals-model.js");
 const source=()=>({
  "2026-11":{goals:[{id:"g",title:"Travel",target:1000}],savings:[{goalId:"g",amount:250,transferred:50}]},
  "2026-12":{savings:[{goalId:"g",amount:100,transferred:100},{goalId:"other",transferred:75}]}
 });
 test("goals persist across months without reclassification",()=>{
  const result=collectGoals(source());assert.equal(result.length,1);
  assert.equal(result[0].ownerMonth,"2026-11");
  assert.equal(collectGoals(source(),"2026-10").length,0);
 });
 test("only linked actual transfers are counted, not planned savings",()=>{
  const data=source(),g=collectGoals(data)[0];
  assert.deepEqual(goalProgress(g,data),{transferred:150,remaining:850,percent:15,count:2});
 });
 test("archiving preserves linked savings and overfunding caps percent",()=>{
  const data=source();data["2026-11"].goals[0].archived=true;
  data["2026-12"].savings.push({goalId:"g",transferred:900});
  const g=collectGoals(data)[0];
  assert.equal(g.archived,true);assert.equal(goalProgress(g,data).transferred,1050);
  assert.equal(goalProgress(g,data).percent,100);
  assert.equal(goalProgress(g,data).remaining,0);
 });
 test("date validation includes leap years",()=>{
  assert.equal(validDate("2028-02-29"),true);
  assert.equal(validDate("2026-02-29"),false);
 });
 test("monthly save, refresh and modal preserve goal identifiers",()=>{
  const root=path.join(__dirname,"..");
  for(const p of ["app.js","cloud.js","cloud-refresh.js"]){
   const src=fs.readFileSync(path.join(root,p),"utf8");
   assert.ok(src.includes("goals"));
  }
  const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
  const ui=fs.readFileSync(path.join(root,"savings-goals.js"),"utf8");
  assert.match(app,/record\.goalId = goalId/);
  assert.match(app,/validLink\(goalId, month, id\)/);
  assert.match(ui,/g\.archived/);
  assert.match(ui,/queueSave\(key,state\.months\[key\]\)/);
 });
})();
``````

### `tests/spending-insights.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/spending-insights.test.cjs)

``````javascript
"use strict";
(function insightTests(){
 const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
 const {monthSpending,comparison,trend,shiftMonth}=require("../spending-insights-model.js");
 const months={
  "2026-10":{expenses:[{category:"Groceries",amount:100,date:"2026-10-05"}]},
  "2026-11":{needs:[{category:"Groceries",amount:120}],
   expenses:[
    {category:"Groceries",amount:90.11,date:"2026-11-10"},
    {category:"Groceries",amount:70.22,date:"2026-11-10"},
    {category:"Other / Custom",customCategory:"Books",amount:20,date:"2026-11-11"}
   ]}
 };
 test("month calculations sum currency accurately and group categories",()=>{
  const r=monthSpending(months["2026-11"],"2026-11");
  assert.equal(r.total,180.33);
  assert.equal(r.count,3);
  assert.equal(r.categories[0].name,"Groceries");
  assert.equal(r.categories[0].overBudget,true);
  assert.equal(r.days[0].amount,160.33);
 });
 test("comparison uses previous month and calculates month-on-month delta",()=>{
  const r=comparison(months,"2026-11");
  assert.equal(r.hasPrevious,true);
  assert.equal(r.previous.total,100);
  assert.equal(r.difference,80.33);
  assert.equal(r.percentChange,80.33);
 });
 test("zero previous spending does not claim an infinite percentage",()=>{
  const r=comparison({"2026-10":{expenses:[]},"2026-11":months["2026-11"]},"2026-11");
  assert.equal(r.percentChange,null);
 });
 test("last six months span year boundaries",()=>{
  assert.equal(shiftMonth("2027-01",-1),"2026-12");
  const series=trend(months,"2027-01",6);
  assert.equal(series.length,6);
  assert.equal(series.at(-1).month,"2027-01");
  assert.equal(series[3].month,"2026-11");
 });
 test("no mutation or automatic spending records",()=>{
  const before=JSON.stringify(months);
  monthSpending(months["2026-11"],"2026-11");
  comparison(months,"2026-11");trend(months,"2026-11");
  assert.equal(JSON.stringify(months),before);
 });
 test("invalid amounts and dates are safely ignored or excluded from daily totals",()=>{
  const r=monthSpending({expenses:[
    {category:"Other",amount:-1,date:"2026-11-02"},
    {category:"Other",amount:"oops",date:"2026-11-03"},
    {category:"Other",amount:20,date:"2026-10-10"}]},"2026-11");
  assert.equal(r.total,20);assert.equal(r.days.length,0);
 });
 test("Spending insights hooks into the existing rendering system with no cloud writes",()=>{
  const root=path.join(__dirname,"..");
  const ui=fs.readFileSync(path.join(root,"spending-insights-ui.js"),"utf8");
  const index=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  assert.match(ui,/oldRender|const old=render/);
  assert.match(ui,/data-si-open/);
  assert.doesNotMatch(ui,/queueSave\(|\.insert\(|\.update\(/);
  for(const file of ["spending-insights-ui.js","spending-insights-model.js","spending-insights.css"]){
   assert.ok(index.includes(file));assert.ok(sw.includes(file));
  }
 });
})();
``````

### `tests/upcoming-bills.test.cjs`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/tests/upcoming-bills.test.cjs)

``````javascript
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { dueDateFor, getSchedule, linkedPayments } = require("../upcoming-bills.js");

const bill = (changes = {}) => ({
  id: "bill-one", entry_type: "expenses", active: true,
  title: "Internet", amount: 250, day_of_month: 31,
  start_month: "2026-01-01", ...changes,
});

test("due dates clamp to month end including leap years", () => {
  assert.equal(dueDateFor("2026-02", 31), "2026-02-28");
  assert.equal(dueDateFor("2028-02", 31), "2028-02-29");
  assert.equal(dueDateFor("2026-04", 31), "2026-04-30");
  assert.equal(dueDateFor("2026-11", 0), null);
  assert.equal(dueDateFor("2026-13", 1), null);
});

test("only active, started bill templates appear", () => {
  const result = getSchedule([
    bill(), bill({ id: "paused", active: false }),
    bill({ id: "future", start_month: "2026-12-01" }),
    bill({ id: "income", entry_type: "income" }),
    bill({ id: "needs", entry_type: "needs" }),
  ], "2026-11", "2026-11-08");
  assert.equal(result.count, 1);
  assert.equal(result.bills[0].id, "bill-one");
  assert.equal(result.total, 250);
});

test("bills sort by date and sum amounts in cents", () => {
  const result = getSchedule([
    bill({ id: "late", day_of_month: 30, amount: 1.1 }),
    bill({ id: "early", day_of_month: 2, amount: 2.2 }),
    bill({ id: "middle", day_of_month: 12, amount: 3.3 }),
  ], "2026-11", "2026-11-08");
  assert.deepEqual(result.bills.map(b => b.id), ["early", "middle", "late"]);
  assert.equal(result.total, 6.6);
});

test("timing labels never claim actual payment status", () => {
  const result = getSchedule([
    bill({ id: "past", day_of_month: 2 }),
    bill({ id: "today", day_of_month: 8 }),
    bill({ id: "later", day_of_month: 15 }),
  ], "2026-11", "2026-11-08");
  assert.deepEqual(result.bills.map(b => b.timing),
    ["date-passed", "due-today", "scheduled"]);
  assert.equal(result.bills.some(b => "paid" in b || "unpaid" in b), false);
});

test("changing months does not mutate recurring templates", () => {
  const input = [bill()];
  const saved = JSON.stringify(input);
  assert.equal(getSchedule(input, "2026-02", "2026-02-10").bills[0].dueDate, "2026-02-28");
  assert.equal(getSchedule(input, "2026-03", "2026-02-10").bills[0].dueDate, "2026-03-31");
  assert.equal(JSON.stringify(input), saved);
});

test("bad rows are ignored safely", () => {
  const result = getSchedule([
    bill({ amount: "oops" }), bill({ amount: -5 }),
    bill({ day_of_month: 40 }), null,
  ], "2026-11", "2026-11-08");
  assert.equal(result.count, 0);
  assert.equal(result.total, 0);
});

test("unlinked matching expense is not treated as a payment", () => {
  const r=getSchedule([bill()],"2026-11","2026-11-08",[
    {id:"e1",title:"Internet",amount:250,date:"2026-11-05"}
  ]);
  assert.equal(r.bills[0].status,"upcoming");
  assert.equal(r.bills[0].recorded,0);
});
test("linked spending marks only that bill paid", () => {
  const r=getSchedule([bill(),bill({id:"rent",title:"Rent",amount:800,day_of_month:5})],
    "2026-11","2026-11-08",[
      {id:"e1",recurringTemplateId:"bill-one",amount:250,date:"2026-11-06"}
    ]);
  assert.equal(r.bills.find(b=>b.id==="bill-one").status,"paid");
  assert.equal(r.bills.find(b=>b.id==="rent").status,"overdue");
});
test("partial payments accumulate without double counting another month", () => {
  const payments=[
    {id:"e1",recurringTemplateId:"bill-one",amount:100,date:"2026-11-05"},
    {id:"e2",recurringTemplateId:"bill-one",amount:150,date:"2026-11-06"},
    {id:"e3",recurringTemplateId:"bill-one",amount:200,date:"2026-10-06"},
  ];
  let r=getSchedule([bill()],"2026-11","2026-11-08",payments.slice(0,1));
  assert.equal(r.bills[0].status,"partial");
  assert.equal(r.bills[0].remaining,150);
  r=getSchedule([bill()],"2026-11","2026-11-08",payments);
  assert.equal(r.bills[0].status,"paid");
  assert.equal(r.bills[0].recorded,250);
  assert.equal(linkedPayments(payments,"bill-one","2026-11").length,2);
});
test("unlinked payment keeps expense and restores remaining balance", () => {
  const e={id:"e1",amount:250,date:"2026-11-06",recurringTemplateId:"bill-one"};
  assert.equal(getSchedule([bill()],"2026-11","2026-11-08",[e]).bills[0].status,"paid");
  delete e.recurringTemplateId;
  const r=getSchedule([bill()],"2026-11","2026-11-08",[e]);
  assert.equal(r.bills[0].status,"upcoming");
  assert.equal(e.amount,250);
});
test("overpayment is paid, with no negative remaining amount", () => {
  const r=getSchedule([bill()],"2026-11","2026-11-08",[
    {id:"e1",amount:300,date:"2026-11-07",recurringTemplateId:"bill-one"}]);
  assert.equal(r.bills[0].status,"paid");
  assert.equal(r.bills[0].remaining,0);
  assert.equal(r.bills[0].recorded,300);
});
test("expense form integration retains links when editing and does not auto-post", () => {
  const fs=require("node:fs"),path=require("node:path");
  const app=fs.readFileSync(path.join(__dirname,"..","app.js"),"utf8");
  const rec=fs.readFileSync(path.join(__dirname,"..","recurring.js"),"utf8");
  assert.match(rec,/openModal\("expenses",null,\{bill:/);
  assert.match(rec,/expense\.recurringTemplateId=id/);
  assert.match(rec,/delete expense\.recurringTemplateId/);
  assert.match(app,/record\.recurringTemplateId = editing\.paymentBillId/);
  assert.match(app,/record\.recurringTemplateId = list\[index\]\.recurringTemplateId/);
});
``````

### `theme.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/theme.js)

``````javascript
"use strict";

/* Penvoria v1.1 - Automatic Device Theme */

(() => {
  const KEY = "penvoria-appearance";
  const choices = ["system", "light", "dark"];

  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function readPreference() {
    try {
      const saved = localStorage.getItem(KEY);

      return choices.includes(saved) ? saved : "system";
    } catch {
      return "system";
    }
  }

  let preference = readPreference();

  let cycleOrder = media.matches
    ? ["system", "light", "dark"]
    : ["system", "dark", "light"];

  function isDark() {
    return preference === "dark" || (preference === "system" && media.matches);
  }

  function applyTheme() {
    const dark = isDark();

    // Apply early to HTML and later to BODY.
    document.documentElement.classList.toggle("dark", dark);

    if (document.body) {
      document.body.classList.toggle("dark", dark);
    }

    // Match mobile browser header color.
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = dark ? "#101c25" : "#11796f";
    });

    const button = document.getElementById("themeBtn");

    if (button) {
      const label =
        preference === "system"
          ? "Auto"
          : preference === "light"
            ? "Light"
            : "Dark";

      // SVG icons work without special device fonts.
      const icons = {
        system: `
          <rect x="3" y="4"
                width="18" height="14" rx="2" />
          <path d="M8 21h8M12 18v3" />
        `,

        light: `
          <circle cx="12" cy="12" r="4" />
          <path d="
            M12 2v2
            M12 20v2
            M4.93 4.93l1.42 1.42
            M17.65 17.65l1.42 1.42
            M2 12h2
            M20 12h2
            M4.93 19.07l1.42-1.42
            M17.65 6.35l1.42-1.42
          " />
        `,

        dark: `
          <path d="
            M20.985 12.486
            A9 9 0 0 1 11.514 3.015
            A9 9 0 1 0 20.985 12.486Z
          " />
        `,
      };

      button.innerHTML = `
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          ${icons[preference]}
        </svg>
      `;

      button.setAttribute(
        "aria-label",
        "Appearance: " + label + ". Click to change.",
      );

      button.title = "Appearance: " + label + " (click to change)";
    }
  }

  function setPreference(value) {
    if (!choices.includes(value)) return;

    preference = value;

    try {
      localStorage.setItem(KEY, value);
    } catch (error) {
      console.warn("Appearance preference not saved:", error);
    }

    applyTheme();
  }

  function attachButton() {
    const button = document.getElementById("themeBtn");

    if (!button || button.dataset.appearanceBound) {
      return;
    }

    button.dataset.appearanceBound = "true";

    button.addEventListener("click", () => {
      // The first click changes the visible theme.
      if (preference === "system") {
        cycleOrder = media.matches
          ? ["system", "light", "dark"]
          : ["system", "dark", "light"];
      }

      const next =
        cycleOrder[(cycleOrder.indexOf(preference) + 1) % cycleOrder.length];

      setPreference(next);
    });

    applyTheme();
  }

  // Apply before the stylesheet paints.
  applyTheme();

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      () => {
        applyTheme();
        attachButton();
      },
      { once: true },
    );
  } else {
    applyTheme();
    attachButton();
  }

  // Respond to device appearance changes.
  if (media.addEventListener) {
    media.addEventListener("change", applyTheme);
  } else if (media.addListener) {
    media.addListener(applyTheme);
  }

  // Sync appearance between tabs on one origin.
  window.addEventListener("storage", (event) => {
    if (event.key === KEY || event.key === null) {
      preference = readPreference();
      applyTheme();
    }
  });

  window.PenvoriaAppearance = {
    setPreference,
    getPreference: () => preference,
  };
})();
``````

### `upcoming-bills.js`

Source: [GitHub pinned](https://github.com/Deftcryo11/penvoria/blob/8f80adff1b16792c92bb86c72b53776f84146240/upcoming-bills.js)

``````javascript
"use strict";
/* Explicit payments only: no automatic transactions or cloud writes. */
(() => {
  function validMonth(key) {
    return /^\d{4}-(0[1-9]|1[0-2])$/.test(String(key));
  }
  function localToday() {
    const now = new Date();
    return String(now.getFullYear()).padStart(4, "0") + "-" +
      String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0");
  }
  function dueDateFor(monthKey, day) {
    if (!validMonth(monthKey)) return null;
    const n = Number(day);
    if (!Number.isInteger(n) || n < 1 || n > 31) return null;
    const last = new Date(Number(monthKey.slice(0,4)), Number(monthKey.slice(5,7)), 0).getDate();
    return monthKey + "-" + String(Math.min(n,last)).padStart(2,"0");
  }
  function linkedPayments(expenses, id, month) {
    if (!id || !validMonth(month)) return [];
    return (Array.isArray(expenses) ? expenses : []).filter(x =>
      x && x.recurringTemplateId === id &&
      typeof x.date === "string" && x.date.startsWith(month + "-") &&
      Number.isFinite(Number(x.amount)) && Number(x.amount) > 0
    );
  }
  function getSchedule(templates, month, today = localToday(), expenses = []) {
    if (!validMonth(month)) return {bills:[],count:0,total:0,recorded:0,remaining:0};
    const bills = (Array.isArray(templates) ? templates : []).flatMap(t => {
      if (!t || t.entry_type !== "expenses" || t.active !== true || !t.id) return [];
      const start = String(t.start_month || "").slice(0,7);
      if (!validMonth(start) || start > month) return [];
      const dueDate = dueDateFor(month,t.day_of_month), amount = Number(t.amount);
      if (!dueDate || !Number.isFinite(amount) || amount <= 0) return [];
      const expectedCents = Math.round(amount*100);
      const payments = linkedPayments(expenses,String(t.id),month);
      const paidCents = payments.reduce((sum,x)=>sum+Math.round(Number(x.amount)*100),0);
      const leftCents = Math.max(0,expectedCents-paidCents);
      const timing = dueDate < today ? "date-passed" : dueDate === today ? "due-today" : "scheduled";
      const status = paidCents >= expectedCents ? "paid" : paidCents > 0 ? "partial" :
        dueDate < today ? "overdue" : dueDate === today ? "due-today" : "upcoming";
      return [{
        id:String(t.id),title:String(t.title||""),amount:expectedCents/100,
        dueDate,timing,status,recorded:paidCents/100,remaining:leftCents/100,paymentCount:payments.length
      }];
    }).sort((a,b)=>a.dueDate.localeCompare(b.dueDate)||a.title.localeCompare(b.title)||a.id.localeCompare(b.id));
    return {
      bills,count:bills.length,
      total:bills.reduce((n,b)=>n+Math.round(b.amount*100),0)/100,
      recorded:bills.reduce((n,b)=>n+Math.round(b.recorded*100),0)/100,
      remaining:bills.reduce((n,b)=>n+Math.round(b.remaining*100),0)/100,
    };
  }
  const api={dueDateFor,localToday,linkedPayments,getSchedule};
  if (typeof window !== "undefined") window.PenvoriaUpcomingBills=api;
  if (typeof module !== "undefined" && module.exports) module.exports=api;
})();
``````

