# 🎭 Playwright

[Playwright](https://playwright.dev) is a modern, open-source framework from Microsoft for end-to-end testing of web apps. One API drives Chromium, Firefox and WebKit, with auto-waiting, network control, tracing and built-in API testing.

## Why Playwright?

| Feature | What it gives you |
|---|---|
| Auto-waiting | No `sleep()`. Actions wait until elements are visible, enabled and stable |
| Web-first assertions | `expect(locator).toHaveText()` retries until it passes or times out |
| Cross-browser | Chromium, Firefox and WebKit (Safari engine) from one test |
| Isolation | Each test gets a fresh browser context, fast and leak-free |
| Trace Viewer | Replay a failed test step by step: DOM, network, console |
| Codegen | Record your clicks and get test code: `npx playwright codegen` |
| API testing | The `request` fixture tests REST APIs with no browser |
| Parallel by default | Tests run across workers out of the box |

## 🚀 Run the examples in this folder

Requires [Node.js](https://nodejs.org) LTS.

```bash
cd 02-playwright
npm install
npx playwright install      # downloads the browsers (one time)
npx playwright test         # run all tests, all browsers
npx playwright show-report  # open the HTML report
```

Other handy commands:

```bash
npx playwright test --project=chromium   # one browser
npx playwright test --headed             # watch the browser
npx playwright test --ui                 # interactive UI mode
npx playwright test -g "deletes"         # tests whose title matches
npx playwright test --debug              # step through with the Inspector
```

## 📁 What's inside

```
02-playwright/
├── playwright.config.ts   # browsers, baseURL, retries, reporters, traces
├── pages/
│   └── TodoPage.ts        # Page Object Model for the TodoMVC demo app
├── tests/
│   ├── todo.spec.ts       # UI tests against https://demo.playwright.dev/todomvc
│   └── api.spec.ts        # REST API tests with the request fixture
└── real-site-template/    # 🔐 template for YOUR site: login, Claude Code, reports, scheduling
```

## 🔐 Testing your own site? Start here

The examples above use a public demo. For a real site that needs a login, use **[real-site-template](./real-site-template)**, a ready-to-copy project with a step-by-step guide:

| Step | What you get |
|---|---|
| **Option A.** Login with password only (fully automated) | `auth.setup.ts` signs in from `.env` before every run |
| **Option B.** Login with OTP / 2FA (saved session) | Save the session once with `codegen --save-storage`, reuse it until it expires |
| Session check | `00-session.spec.ts` fails clearly when the saved login expires |
| 🤖 AI-generated tests | Let **Claude Code** + playwright-cli explore your site and write the tests |
| Reports | A new timestamped HTML report per run, screenshots + traces |
| Scheduling | `run-tests.ps1` + Windows Task Scheduler: daily runs that open the report |

One `LOGIN_MODE` setting in `.env` switches between Option A and Option B.

## 🧠 Core concepts

### Locators: prefer user-facing ones

```ts
page.getByRole('button', { name: 'Sign in' });   // best: how users and screen readers see it
page.getByLabel('Email');                         // form fields
page.getByPlaceholder('What needs to be done?');
page.getByText('Welcome back');
page.getByTestId('todo-item');                    // stable data-testid hook
page.locator('.css-selector');                    // last resort
```

### Web-first assertions

```ts
await expect(page).toHaveURL(/dashboard/);
await expect(page.getByRole('heading')).toHaveText('Dashboard');
await expect(page.getByTestId('todo-item')).toHaveCount(3);
await expect(page.getByRole('alert')).toBeHidden();
```

### Fixtures and hooks

```ts
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('has title', async ({ page }) => {
  await expect(page).toHaveTitle(/Playwright/);
});
```

### Network mocking

```ts
await page.route('**/api/users', route =>
  route.fulfill({ json: [{ id: 1, name: 'Mock User' }] }),
);
```

### Reuse login with storageState

Sign in once in a setup project, save the session to `.auth/user.json`, and let every test start signed in:

```ts
// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Username').fill(process.env.TEST_USER!);
  await page.getByLabel('Password').fill(process.env.TEST_PASS!);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).not.toHaveURL(/login/);
  await page.context().storageState({ path: '.auth/user.json' });
});
```

```ts
// playwright.config.ts (projects section)
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
    dependencies: ['setup'],
  },
],
```

For a site with **OTP / 2FA**, a code can't be automated. Save the session by hand instead and reuse it until it expires:

```bash
npx playwright codegen --save-storage=.auth/user.json https://your-site.com
```

The full walkthrough for both cases, with working files, is in [real-site-template](./real-site-template).

> ⚠️ Add `.auth/` and `.env` to `.gitignore`. A saved session can log anyone into that account.

## ✅ Tips

- Never use `page.waitForTimeout()` to "fix" flakiness. Wait for a state with `expect` instead.
- Keep tests independent: each one sets up its own data.
- Use `trace: 'retain-on-failure'` and open traces with `npx playwright show-trace`.
- Run in CI with `retries: 2` and the `github` reporter. See [09-ci-cd](../09-ci-cd).

## 📚 Learn more

- [Official docs](https://playwright.dev/docs/intro)
- [Best practices](https://playwright.dev/docs/best-practices)
- [Playwright on GitHub](https://github.com/microsoft/playwright)
