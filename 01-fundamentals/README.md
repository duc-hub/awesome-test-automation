# 🧱 Test Automation Fundamentals

Before picking a tool, learn **what** to automate, **where** in the stack to test it and **why**. Tools change; these ideas don't.

## What is test automation?

Using code to run checks against software and compare actual results with expected results, without a human clicking through it. Good automation gives the team **fast, reliable feedback** on every change.

## 🔺 The Testing Pyramid

```
            /\
           /  \        E2E / UI tests       few, slow, expensive, realistic
          /----\
         /      \      Integration / API    some, medium speed
        /--------\
       /          \    Unit tests           many, fast, cheap, isolated
      /------------\
```

- **Unit tests**: one function or class, no network or database. Milliseconds each.
- **Integration / API tests**: several components or services together, usually through an API.
- **End-to-end (E2E) tests**: the whole system through the UI, like a real user.

Push each check as **low** in the pyramid as it can go. If a rule can be checked with an API test, don't check it through the browser.

> Anti-pattern: the **ice-cream cone**, mostly manual and UI tests with few unit tests. Slow, flaky and costly.

## 🧪 Types of testing

| Type | Question it answers | Typical tools |
|---|---|---|
| Unit | Does this function work? | JUnit, pytest, Jest, Vitest |
| Integration | Do these parts work together? | Testcontainers, REST Assured |
| API | Does the API honour its contract? | Playwright, Postman, REST Assured |
| E2E / UI | Can a user complete the flow? | Playwright, Selenium, Cypress |
| Smoke | Is the build alive at all? | Any, a small fast subset |
| Regression | Did we break something that worked? | The full automated suite |
| Performance | Is it fast enough under load? | k6, JMeter, Gatling |
| Security | Can it be abused? | OWASP ZAP, Burp Suite |
| Accessibility | Can everyone use it? | axe-core, Lighthouse |
| Visual | Does it still look right? | Playwright screenshots, Percy |
| Contract | Do consumer and provider agree? | Pact |

## 🎯 What should you automate?

Automate when a test is:

- ✅ Run often (every commit, every release)
- ✅ Stable in its requirements
- ✅ Business-critical (login, checkout, payments)
- ✅ Data-heavy or repetitive (many input combinations)
- ✅ Hard or slow to do by hand (many browsers, APIs, load)

Keep it manual when it is:

- ❌ Exploratory or usability testing (needs human judgement)
- ❌ A one-off check
- ❌ A feature whose UI changes every week
- ❌ More expensive to automate and maintain than to run by hand

## 📐 Anatomy of a good test: Arrange, Act, Assert

```ts
test('applies a 10% discount code', async ({ page }) => {
  // Arrange: get to a known state
  await page.goto('/cart?items=book');

  // Act: do one thing
  await page.getByLabel('Discount code').fill('SAVE10');
  await page.getByRole('button', { name: 'Apply' }).click();

  // Assert: check the outcome
  await expect(page.getByTestId('total')).toHaveText('$18.00');
});
```

A good automated test is:

- **Fast**: seconds, not minutes
- **Independent**: runs alone and in any order
- **Repeatable**: same result every time (no flakiness)
- **Self-validating**: passes or fails with no human reading logs
- **Readable**: the name says what behaviour is checked

## 🧭 Key terms

| Term | Meaning |
|---|---|
| Test case | One scenario with steps and an expected result |
| Test suite | A group of test cases |
| Fixture | Setup and teardown shared by tests |
| Assertion | A check that fails the test when false |
| Mock / Stub | A fake replacement for a real dependency |
| Flaky test | A test that passes and fails with no code change |
| Test data | The inputs and records a test needs |
| SUT | System Under Test |
| SDET | Software Development Engineer in Test |
| Shift-left | Testing earlier in the development cycle |

## ➡️ Next

Pick a web tool: [Playwright](../02-playwright) · [Selenium](../03-selenium) · [Cypress](../04-cypress)
