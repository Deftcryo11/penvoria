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

