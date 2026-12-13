# ✅ Best Practices

Hard-won lessons that keep a test suite **fast, stable and trusted**. They apply to every tool in this repo.

## 🎯 Locators

Prefer locators that match how **users** find things, and that don't break when styling changes.

| Rank | Locator | Example |
|---|---|---|
| 🥇 | Role + accessible name | `getByRole('button', { name: 'Submit' })` |
| 🥈 | Label / placeholder / text | `getByLabel('Email')` |
| 🥉 | Dedicated test id | `[data-testid="cart-total"]` |
| ⚠️ | Short CSS | `.cart .total` |
| ❌ | Long XPath / generated classes | `//div[3]/span[2]`, `.css-1x2y3z` |

Ask developers to add `data-testid` attributes; it's a cheap, high-value habit.

## 🌀 Flaky tests

A flaky test passes and fails with no code change. Flakiness destroys trust: once people learn to "just re-run it", real bugs slip through.

### Common causes and fixes

| Cause | Fix |
|---|---|
| Fixed `sleep()` | Wait for a condition: visible, enabled, response received |
| Asserting too early | Use retrying assertions (`expect(locator).toHaveText()`) |
| Shared test data | Unique data per test; create and clean up via API |
| Test order dependency | Every test sets up its own state |
| Animations / transitions | Wait for the final state, or disable animations in test env |
| Third-party services | Mock them at the network layer |
| Time zones, dates | Freeze the clock or use fixed dates |
| Too many parallel workers | Tune workers to the environment's capacity |

### Handling a flaky test

1. **Reproduce**: run it in a loop (`npx playwright test --repeat-each=20`).
2. **Look at the trace / video** of a failed run.
3. **Fix the root cause**. Retries hide flakiness; they don't fix it.
4. If you can't fix it today, **quarantine** it (tag and track it), don't delete or ignore it silently.

## ✍️ Naming and structure

- Name tests by behaviour: `rejects login with a wrong password`, not `test_login_3`.
- One behaviour per test. Several assertions are fine if they check the same outcome.
- Use **Arrange, Act, Assert** and keep each section short.
- Group with `describe` blocks by feature, not by page.

## 🧹 Maintainability

- **DRY in helpers, DAMP in tests**: share setup code, but keep each test readable on its own.
- Page objects hold locators and actions; **tests hold assertions**.
- No hard-coded URLs, credentials or environment details. Use config and env vars.
- Delete tests that no longer add value. A smaller, trusted suite beats a big, ignored one.
- Review test code like production code: lint, type-check, code review.

## ⚡ Speed

- Push checks down the [pyramid](../01-fundamentals): API over UI where possible.
- Log in once and reuse the session (`storageState`, `cy.session`).
- Set up data through APIs, not through the UI.
- Run tests in parallel and shard in CI.
- Mock slow or unreliable third parties.

## 🔒 Security of test code

- Never commit passwords, tokens, `.env` files or saved sessions (`.auth/`).
- Use dedicated test accounts with minimal permissions.
- Mask secrets in logs and reports.

## 🐞 Debuggability

- Capture **screenshots, video and traces on failure**.
- Write assertion messages that explain the failure.
- Log the important context: environment, user, test data ids.
- Make reports easy to reach from CI (upload as artifacts).

## 📋 Quick checklist before you merge a test

- [ ] Fails when the feature is broken (you saw it fail once)
- [ ] Passes 10 times in a row locally
- [ ] Runs alone and in parallel
- [ ] No sleeps, no hard-coded secrets
- [ ] Clear name and readable steps
