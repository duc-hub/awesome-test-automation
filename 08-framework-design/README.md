# 🏗️ Test Framework Design

A test framework is the structure, conventions and helpers around your tests. A good one makes tests **easy to write, easy to read and cheap to maintain** as the suite grows from 10 tests to 1,000.

## Goals of a good framework

- **Readable**: a test reads like a user story
- **Maintainable**: a UI change is fixed in one place
- **Reusable**: common steps and data builders are shared
- **Scalable**: runs in parallel, across environments
- **Debuggable**: failures come with screenshots, traces and logs
- **Configurable**: environment, browser and credentials come from config, not code

## 📁 Example structure (Playwright + TypeScript)

```
my-tests/
├── playwright.config.ts
├── .env.example            # documents required variables (no secrets)
├── config/
│   └── environments.ts     # dev / staging / prod URLs
├── pages/                  # Page Objects
│   ├── LoginPage.ts
│   └── components/
│       └── Header.ts       # reusable component objects
├── fixtures/
│   └── test.ts             # custom fixtures (logged-in page, API client)
├── data/
│   └── users.ts            # test data and builders
├── utils/
│   └── api-client.ts       # API helpers for fast setup and teardown
└── tests/
    ├── auth/
    ├── checkout/
    └── api/
```

## 🧩 Design patterns

### Page Object Model (POM)

Wrap each page (or component) in a class that exposes **actions**, not selectors. See the runnable [`TodoPage.ts`](../02-playwright/pages/TodoPage.ts).

```ts
// ❌ Test knows the DOM
await page.locator('#user').fill('demo');
await page.locator('#pass').fill('secret');
await page.locator('button.submit').click();

// ✅ Test knows the intent
await loginPage.loginAs('demo', 'secret');
```

### Custom fixtures (Playwright)

Fixtures inject ready-made objects into tests, replacing repetitive `beforeEach` code:

```ts
// fixtures/test.ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = { loginPage: LoginPage };

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },
});
export { expect } from '@playwright/test';
```

```ts
import { test, expect } from '../fixtures/test';

test('shows an error for a wrong password', async ({ loginPage }) => {
  await loginPage.loginAs('demo', 'wrong');
  await expect(loginPage.error).toHaveText('Invalid credentials');
});
```

### Other useful patterns

| Pattern | Use it for |
|---|---|
| **Screenplay** | Large suites; models Actors, Tasks and Questions |
| **Builder** | Readable test data: `new UserBuilder().admin().withEmail(x).build()` |
| **Factory** | Creating page objects or drivers per browser or platform |
| **Singleton** | One config or driver manager (be careful with parallel runs) |
| **Data-driven** | Same test, many inputs |

### Data-driven tests

```ts
const cases = [
  { input: 'user@example.com', valid: true },
  { input: 'no-at-sign',       valid: false },
  { input: '',                 valid: false },
];

for (const { input, valid } of cases) {
  test(`email "${input}" is ${valid ? 'accepted' : 'rejected'}`, async ({ page }) => {
    // ...
  });
}
```

## 🗃️ Test data management

- Create data through the **API or database** before the test, not through the UI.
- Make data **unique per test** (timestamps, UUIDs) so parallel tests don't collide.
- **Clean up** after yourself, or use disposable environments.
- Keep secrets in environment variables or a secret manager. Commit an `.env.example`, never `.env`.

## 📊 Reporting

| Reporter | Notes |
|---|---|
| Playwright HTML | Built in; screenshots, videos, traces |
| [Allure](https://allurereport.org) | Rich, multi-language, history and trends |
| JUnit XML | Universal format that CI servers understand |
| ExtentReports | Popular in Java/Selenium stacks |

## ⚙️ Configuration and environments

```ts
// config/environments.ts
const envs = {
  dev:     'https://dev.example.com',
  staging: 'https://staging.example.com',
} as const;

export const baseURL = envs[(process.env.TEST_ENV ?? 'dev') as keyof typeof envs];
```

```bash
TEST_ENV=staging npx playwright test
```

## ✅ Checklist

- [ ] No hard-coded URLs, credentials or sleeps
- [ ] Page objects return data or other page objects, and don't assert business rules
- [ ] Tests are independent and can run in parallel
- [ ] Failures attach screenshot + trace/log
- [ ] Lint and type-check run on test code too
- [ ] A new teammate can run the suite with one command from the README
