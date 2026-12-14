<a id="top"></a>

# 🔐 Test Your Own Site: Login, AI-Generated Tests, Reports and Scheduling

The [examples one level up](../) test a public demo. This template is for **your real site**, where tests must be signed in. It works for sites **with or without OTP / 2FA**: the common steps are shared, and only the login step differs. It also shows how to let **Claude Code** explore your site and write the tests, and how to run them **on a schedule** with the report opening automatically.

## Contents

- [Part 1. Common setup](#part-1)
  - [Step 1. Prerequisites](#step-1)
  - [Step 2. Create the Playwright project](#step-2)
  - [Step 3. Protect secrets with .gitignore](#step-3)
- [Part 2. Set up login (pick one)](#part-2)
  - [Option A. Login with password only (fully automated)](#option-a)
  - [Option B. Login with OTP / 2FA (saved session)](#option-b)
- [Part 3. Generate tests with Claude Code](#part-3)
- [Part 4. Run the tests and view the report](#part-4)
- [Part 5. Run on a schedule (Windows)](#part-5)
- [Quick comparison: Option A vs Option B](#comparison)

## 📁 What's in this folder

```
real-site-template/
├── .env.example            # BASE_URL, LOGIN_MODE, test credentials (copy to .env)
├── playwright.config.ts    # switches between Option A and B with LOGIN_MODE
├── tests/
│   ├── auth.setup.ts       # Option A: signs in and saves .auth/user.json
│   └── 00-session.spec.ts  # fails clearly when the saved session has expired
├── run-tests.ps1           # runs the tests, then opens the newest report
└── .gitignore              # keeps .env, .auth/ and reports/ out of git
```

---

<a id="part-1"></a>

## Part 1. Common setup

Do these steps for every test project, with or without OTP.

<a id="step-1"></a>

### Step 1. Prerequisites

One time per PC:

- **Node.js** (LTS) installed. Check with `node -v`.
- **Claude Code** installed and signed in. Check with `claude --version`. (Needed for [Part 3](#part-3) only.)
- **playwright-cli** (the browser tool Claude uses to explore your site), plus its skill for Claude Code:

```bash
npm install -g @playwright/cli@latest
playwright-cli install --skills
```

[⬆ Go to top](#top)

<a id="step-2"></a>

### Step 2. Create the Playwright project

Pick one way.

**Option 1: start from an empty project.** Create a project folder and initialise Playwright Test in it:

```bash
mkdir my-site-tests
cd my-site-tests
npm init playwright@latest
```

Accept the defaults (TypeScript, `tests` folder, install browsers). This creates `package.json`, `playwright.config.ts`, the `tests/` folder and downloads the browsers. Run every later step from this folder.

You can delete the sample `tests/example.spec.ts` that this creates.

Then copy the files you need from this folder as you go through Part 2: [`playwright.config.ts`](./playwright.config.ts), [`.env.example`](./.env.example), [`tests/auth.setup.ts`](./tests/auth.setup.ts), [`tests/00-session.spec.ts`](./tests/00-session.spec.ts) and, for scheduling, [`run-tests.ps1`](./run-tests.ps1).

**Option 2: copy this template.** Everything is already in place:

```bash
cd real-site-template
npm install
npx playwright install chromium
```

Either way, create your `.env` from the example and set `BASE_URL` to your site:

```bash
cp .env.example .env        # Windows: copy .env.example .env
```

[⬆ Go to top](#top)

<a id="step-3"></a>

### Step 3. Protect secrets with .gitignore

Add these lines to `.gitignore` (this template's [`.gitignore`](./.gitignore) already has them):

```
.auth/
.env
reports/
```

`.auth/user.json` can log anyone into your account, and `.env` holds your test password (Option A), so neither should ever be committed.

[⬆ Go to top](#top)

---

<a id="part-2"></a>

## Part 2. Set up login (pick one)

Both options end with the same result: a saved login in `.auth/user.json` that every test reuses, so tests start already signed in.

- **Option A** signs in automatically on every run. Use it when the site only asks for a username and password.
- **Option B** uses a login you save by hand, because an OTP can't be automated. Use it when the site sends a one-time code.

<a id="option-a"></a>

### Option A. Login with password only (fully automated)

**A1. Store test credentials in `.env`**

If you started from an empty project, install `dotenv` so the config can read `.env` (the template already has it):

```bash
npm install -D dotenv
```

Then set these in `.env`:

```
LOGIN_MODE=password
TEST_USER=your-test-username
TEST_PASS=your-test-password
```

Use a dedicated test account, not your personal one.

**A2. Adapt the login setup test**

[`tests/auth.setup.ts`](./tests/auth.setup.ts) signs in once at the start of each run and saves the session:

```ts
setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Username').fill(user);
  await page.getByLabel('Password').fill(pass);
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Fails clearly if the login didn't work
  await expect(page).not.toHaveURL(/login/);

  await page.context().storageState({ path: '.auth/user.json' });
});
```

Change the URL, labels and button name to match your login page. To find them, run `npx playwright codegen https://your-site.com/login`, click through the login, and copy the locators it records.

**A3. How the config uses it**

With `LOGIN_MODE=password`, [`playwright.config.ts`](./playwright.config.ts) adds a `setup` project that every other test depends on:

```ts
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
    dependencies: ['setup'],
  },
],
```

Create the saved login once (you need it for [Part 3](#part-3)):

```bash
npm run auth        # = npx playwright test --project=setup
```

After this, every `npx playwright test` signs in again automatically, so the session never goes stale.

[⬆ Go to top](#top)

<a id="option-b"></a>

### Option B. Login with OTP / 2FA (saved session)

**B1. Save your session manually**

Set `LOGIN_MODE=otp` in `.env`, then:

```bash
npx playwright codegen --save-storage=.auth/user.json https://your-site.com
```

Sign in, enter the OTP, wait until you're on the home page, then **close the browser window**. That's when it writes `.auth/user.json`. When the session expires later, rerun this step.

**B2. How the config uses it**

With `LOGIN_MODE=otp`, there's no setup project. Every test simply loads the saved session:

```ts
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' } },
],
```

**B3. The session check test**

So an expired session fails clearly instead of every test failing mysteriously, [`tests/00-session.spec.ts`](./tests/00-session.spec.ts) runs first:

```ts
test('session still valid', async ({ page }) => {
  await page.goto('/');
  await expect(page).not.toHaveURL(/login/);
});
```

When this test fails, rerun [B1](#option-b).

[⬆ Go to top](#top)

---

<a id="part-3"></a>

## Part 3. Generate tests with Claude Code 🤖

Make sure `.auth/user.json` exists (Option A: `npm run auth`, Option B: step B1). Then start `claude` in this folder and ask:

```
Use playwright-cli with the saved state in .auth/user.json to explore my site, then write a Playwright test for each page.
```

Claude opens your site already signed in, explores the pages, and writes spec files into `tests/`. **Review every generated test** like a teammate's code: check that the assertions test real behaviour, and use the locator and flakiness rules in [10-best-practices](../../10-best-practices).

[⬆ Go to top](#top)

---

<a id="part-4"></a>

## Part 4. Run the tests and view the report

```bash
npx playwright test
```

Each run writes a **new, timestamped report folder** under `reports/`, so old reports are kept:

```ts
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
reporter: [['html', { outputFolder: `reports/${stamp}`, open: 'never' }]],
```

Open one with:

```bash
npx playwright show-report reports/<folder>
```

Screenshots are attached to every test, and traces are kept for failed tests (open the trace from the report to replay the failure step by step).

[⬆ Go to top](#top)

---

<a id="part-5"></a>

## Part 5. Run on a schedule (Windows)

[`run-tests.ps1`](./run-tests.ps1) runs the tests, waits until they finish (pass or fail), finds the newest folder under `reports\` and opens it with `npx playwright show-report`.

Try it once by hand from this folder:

```
powershell -NoProfile -ExecutionPolicy Bypass -File .\run-tests.ps1
```

When the tests finish, a Command Prompt window opens and the report appears in your browser. Close that window when you're done with the report.

### Schedule it with Task Scheduler

Register a daily run at 8:00 AM from a Command Prompt (change the path):

```
schtasks /create /tn "Playwright tests" /sc daily /st 08:00 /it /tr "powershell.exe -NoProfile -ExecutionPolicy Bypass -File \"D:\path\to\real-site-template\run-tests.ps1\""
```

`/it` means "Run only when user is logged on", which is needed so the report can open in your browser on screen.

| Command | What it does |
|---|---|
| `schtasks /run /tn "Playwright tests"` | Runs the job now, to test it |
| `schtasks /query /tn "Playwright tests"` | Shows its status and next run time |
| `schtasks /delete /tn "Playwright tests" /f` | Removes it |

Notes:

- If yesterday's report window is still open, close it first. Both report servers use the same port, so the new one can't start while the old one is running.
- With **Option A**, scheduled runs keep working because each run signs in again.
- With **Option B**, scheduled runs work only until the saved session expires. When `session still valid` fails, rerun [B1](#option-b).
- On macOS or Linux, use `cron` instead, or run it in CI on a schedule (see [09-ci-cd](../../09-ci-cd)).

[⬆ Go to top](#top)

---

<a id="comparison"></a>

## Quick comparison: Option A vs Option B

| | Option A (password only) | Option B (OTP / 2FA) |
|---|---|---|
| `LOGIN_MODE` | `password` | `otp` |
| How login is saved | `tests/auth.setup.ts` signs in automatically | You sign in by hand with `codegen` |
| Credentials stored | `.env` (test username and password) | None, only `.auth/user.json` |
| Session expiry | Not a problem, refreshed every run | Rerun B1 when it expires |
| Session check | Setup test + `00-session.spec.ts` | `00-session.spec.ts` |
| Unattended schedule | Works indefinitely | Works until the session expires |

[⬆ Go to top](#top)
