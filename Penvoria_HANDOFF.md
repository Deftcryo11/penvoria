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

