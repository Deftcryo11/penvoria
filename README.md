# Penvoria — Personal Finance

Penvoria is a responsive, installable personal-finance PWA for monthly budgets in **Maldivian Rufiyaa (MVR)**.

- Production: https://penvoria.vercel.app/
- Stack: plain HTML, CSS and browser JavaScript (no framework, no build step, no `package.json`), Supabase for sign-in and storage, Vercel for hosting.

## Features

- **Overview:** monthly dashboard, budget warnings, trends and one Upcoming Bills & Payments section with overdue / due-soon labels.
- **Planning:** income, needs allocations and planned savings; copy the previous month's plan.
- **Spending:** quick expense entry, category allocations, search and filters.
- **Spending insights:** read-only analytics for the selected month — month-on-month comparison, six-month expense trend, category changes, allocation usage and top spending days.
- **Savings goals:** target, deadline and progress. Progress counts only the amount **actually transferred** in Savings entries explicitly linked to a goal; planned-but-untransferred savings never count.
  - Goals can be archived.
  - Deleting an archived goal is a **recoverable soft delete**: it moves to *Deleted goals* and can be restored. Its linked savings entries are never changed.
  - Goal definitions are stored inside the monthly budget of the month they were created in.
- **Monthly history:** month-by-month records and permanent month deletion with an optional JSON backup.
  - A month that contains savings goal definitions (including archived or deleted goals) **cannot be deleted**. This protects goal history.
  - The delete re-checks the cloud copy and its revision before removing anything. There is no restore for a deleted month.
- **Recurring transactions:** grouped templates (Bills & Payments, Expected Income, Planned Savings, Other Allocations) and a selected-month bills calendar.
  - Templates never create entries or payments automatically.
  - A bill's paid / partial status comes only from Spending expenses you explicitly record or link to it. Unlinking keeps the expense.
- **Reports:** export CSV or PDF reports for a chosen period, or a JSON backup.
- **Sync safety:** every monthly save is revision-checked, so a change from another device is never silently overwritten. Conflicts open a review screen where you compare both copies, save a backup, and choose which to keep. Unsynced edits are kept as local recovery drafts. Only one browser tab per account can edit at a time.
- **App experience:** installable iPhone PWA with five-tab bottom navigation (Overview, Planning, Spending, Goals, More), desktop sidebar, light / dark / system theme and update prompts.

## Set up a new environment (`config.js`)

The browser reads its Supabase settings from `config.js`:

```js
window.PENVORIA_CONFIG = {
  url: "https://<project-ref>.supabase.co",
  publishableKey: "<publishable key>",
};
```

1. In the Supabase dashboard, open **Project Settings → API Keys** and copy the project URL and the **publishable** key (`sb_publishable_…`, or the legacy `anon` key).
2. Put those two values in `config.js`. The publishable key is designed to be public; Row Level Security is what protects the data.
3. **Never** put a `service_role` / secret key, database password or access token in `config.js` or anywhere else in this repository. Anything in this repository is public.
4. In **Authentication → URL Configuration**, add every address that sign-in or password reset should return to:
   - `https://penvoria.vercel.app/**` (production)
   - your Vercel preview addresses, for example `https://penvoria-git-*-<team>.vercel.app/**`
   - `http://localhost:5500/**` for local testing

   Password reset emails link back to `reset-password.html?mode=update` on whichever site sent them. If that site isn't listed, Supabase falls back to the Site URL.
5. A new Supabase project needs the `monthly_budgets` and `recurring_templates` tables with owner-only RLS policies for SELECT, INSERT, UPDATE and DELETE, plus the revision trigger on `monthly_budgets`. There are no migration files in this repository; copy the schema from the existing project after reviewing it.

## Run locally

Serve the folder over HTTP. Opening `index.html` directly (`file://`) breaks the service worker and sign-in.

```sh
cd penvoria
python -m http.server 5500
```

Then open http://localhost:5500/ (and make sure it's in the Supabase redirect list above).

## Tests

Node.js 22+ is needed; there is nothing to install.

```sh
for f in *.js tests/*.cjs; do node --check "$f"; done   # syntax
node --test tests/*.test.cjs                              # regression tests
```

GitHub Actions runs the same checks on every push and pull request. These tests don't cover the live database, Supabase RLS or real iPhone PWA behaviour, so check those by hand on a preview.

## Data safety and security

- Financial records live in Supabase `monthly_budgets` and `recurring_templates`. Both tables have RLS enabled with owner-only policies, and signed-out visitors have no table access.
- Unsynced drafts are stored in readable local browser storage; use a trusted device and wait for **All changes saved** before signing out, force-closing or applying an update.
- Keep exported backups **outside this repository**. `.gitignore` blocks common backup filenames but can't remove anything already committed; treat any financial export ever pushed here as public.
- Preview and production may share the same Supabase project. Test with disposable records, never with valuable financial data.

## Offline behaviour

Opening or reloading the app needs a network connection; offline navigation shows `offline.html`. The service worker caches only the app's own files, never Supabase responses or financial data. This is not an offline-first app.

## Release process

1. Work on the `beta-testing` branch (kept in line with `main`).
2. Pushing creates a Vercel Preview deployment. Test it on desktop and on an installed iPhone PWA using disposable records.
3. Open a pull request into `main` and merge only after the checks pass and the owner approves. Never force-push `main`.
4. When cached files change, bump `CACHE_NAME` in `sw.js` so installed apps pick up the new version.

**Third-party scripts** (Supabase, jsPDF) load from jsDelivr at an exact version with an `integrity` hash, so the browser refuses a file that has changed. To upgrade one, change the version in **both** `index.html` and `reset-password.html` (for Supabase) and replace the `integrity` value with the new file's SHA-384 hash, for example from `https://www.srihash.org/`. `tests/cdn-integrity.test.cjs` fails if a script loses its pin or hash.
