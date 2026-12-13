# 🎯 QA / SDET Interview Prep

Common test automation interview questions with short, solid answers. Use them to check your understanding, then explain them **in your own words with examples from your work**.

## 📑 Contents

- [Fundamentals](#fundamentals)
- [Web automation](#web-automation)
- [Playwright](#playwright)
- [Selenium](#selenium)
- [API testing](#api-testing)
- [Framework and CI/CD](#framework-and-cicd)
- [Scenario questions](#scenario-questions)
- [Coding exercises](#coding-exercises)

---

## Fundamentals

<details>
<summary><b>1. What is the testing pyramid and why does it matter?</b></summary>

Many fast unit tests at the bottom, fewer integration/API tests in the middle, and few slow E2E tests on top. It keeps feedback fast and the suite stable and cheap. Inverting it (mostly UI tests) leads to slow, flaky pipelines.
</details>

<details>
<summary><b>2. What should and shouldn't be automated?</b></summary>

Automate stable, repetitive, high-risk and data-heavy checks: regression, smoke, critical flows, APIs. Keep exploratory, usability and one-off checks manual, as well as features whose UI changes constantly.
</details>

<details>
<summary><b>3. Smoke vs sanity vs regression testing?</b></summary>

**Smoke**: a quick, broad check that the build works at all. **Sanity**: a narrow check that a specific fix or feature works. **Regression**: re-running existing tests to make sure changes didn't break what used to work.
</details>

<details>
<summary><b>4. Verification vs validation?</b></summary>

Verification: "are we building the product right?" (meets the spec; reviews, static checks). Validation: "are we building the right product?" (meets user needs; testing the running product).
</details>

<details>
<summary><b>5. What is a flaky test and how do you deal with it?</b></summary>

A test that passes and fails without code changes. Reproduce it (run in a loop), inspect traces/logs, and fix the root cause: usually bad waits, shared data, order dependency or external services. Quarantine and track it if it can't be fixed right away. Retries hide flakiness; they don't fix it.
</details>

## Web automation

<details>
<summary><b>6. How do you choose a good locator?</b></summary>

Prefer user-facing and stable attributes: role + accessible name, label, then a dedicated `data-testid`. Avoid long XPaths, index-based selectors and auto-generated CSS classes.
</details>

<details>
<summary><b>7. How do you handle dynamic elements and waits?</b></summary>

Wait for a condition, not a fixed time: explicit waits in Selenium, auto-waiting and web-first assertions in Playwright, retry-able assertions in Cypress. Use stable attributes or partial text for dynamic ids.
</details>

<details>
<summary><b>8. What is the Page Object Model? Pros and cons?</b></summary>

A class per page/component that hides locators and exposes actions. Pros: reuse, readability, one place to fix UI changes. Cons: can become bloated "god objects" if pages are huge; split into components.
</details>

<details>
<summary><b>9. How do you handle iframes, new tabs and alerts?</b></summary>

Selenium: `switchTo().frame()`, `switchTo().window(handle)`, `switchTo().alert()`. Playwright: `page.frameLocator()`, `context.waitForEvent('page')`, `page.on('dialog', d => d.accept())`.
</details>

## Playwright

<details>
<summary><b>10. Why Playwright over Selenium?</b></summary>

Auto-waiting, web-first assertions, built-in parallelism, browser contexts for isolation, network interception, Trace Viewer, codegen and API testing, all out of the box. Selenium wins on language/browser breadth and ecosystem maturity.
</details>

<details>
<summary><b>11. What is a browser context?</b></summary>

An isolated, incognito-like session inside one browser instance: own cookies, storage and cache. Playwright gives each test a fresh context, which is fast and prevents state leaking between tests.
</details>

<details>
<summary><b>12. How do you avoid logging in for every test?</b></summary>

Log in once in a setup project, save `storageState` to a file, and have test projects load it with `use: { storageState }` and `dependencies: ['setup']`.
</details>

<details>
<summary><b>13. What are fixtures in Playwright?</b></summary>

Reusable setup/teardown injected into tests by name (`page`, `request`, or your own via `test.extend`). They run only when a test uses them and can be scoped per test or per worker.
</details>

## Selenium

<details>
<summary><b>14. Implicit vs explicit vs fluent wait?</b></summary>

Implicit: global timeout for finding elements. Explicit: waits for a specific condition on a specific element. Fluent: explicit wait with custom polling interval and ignored exceptions. Don't mix implicit and explicit waits.
</details>

<details>
<summary><b>15. What is Selenium Grid?</b></summary>

A hub/router that distributes tests to nodes running different browsers and OSes, enabling parallel and cross-browser execution. Often run with Docker images.
</details>

<details>
<summary><b>16. What causes StaleElementReferenceException?</b></summary>

The element was found, then the DOM re-rendered, so the reference points to a removed node. Re-find the element after the change, or wait for the new state before interacting.
</details>

## API testing

<details>
<summary><b>17. What do you validate in an API test?</b></summary>

Status code, body values and types, schema/contract, headers, error responses for bad input, auth (401/403), side effects (GET after POST) and response time.
</details>

<details>
<summary><b>18. PUT vs PATCH? 401 vs 403?</b></summary>

PUT replaces the whole resource; PATCH updates part of it. 401: not authenticated (missing/invalid credentials). 403: authenticated but not allowed.
</details>

<details>
<summary><b>19. What is contract testing?</b></summary>

Consumers define the requests and responses they rely on; providers verify they still satisfy them (e.g. Pact). Catches breaking API changes without full end-to-end environments.
</details>

## Framework and CI/CD

<details>
<summary><b>20. Walk me through a framework you built.</b></summary>

Structure your answer: **language + tool**, **folder structure** (pages, tests, fixtures, data, utils), **design patterns** (POM, builders), **config** (environments, secrets), **reporting** (HTML/Allure + traces), **CI** (when it runs, sharding, artifacts), and **one problem you solved** (e.g. cut runtime 60% with API setup and parallelism).
</details>

<details>
<summary><b>21. How do you run tests in CI?</b></summary>

Pipeline triggers on PR and merge; installs dependencies and browsers (or uses a Docker image); runs a smoke suite on PRs and the full suite nightly; shards across machines; retries on CI only; uploads reports as artifacts; fails the build on failures.
</details>

<details>
<summary><b>22. How do you manage test data?</b></summary>

Create it per test via API or DB, make it unique (UUID/timestamp), clean it up afterwards, keep secrets in env vars/secret managers, and use builders/factories for readability.
</details>

## Scenario questions

<details>
<summary><b>23. The suite takes 2 hours. How do you speed it up?</b></summary>

Measure the slowest tests first. Then: run in parallel and shard, replace UI setup with API calls, reuse login state, move checks down to API/unit level, remove duplicate tests, mock slow third parties, and split into a fast PR suite plus nightly full run.
</details>

<details>
<summary><b>24. A test passes locally but fails in CI. What do you check?</b></summary>

Environment differences: screen size/headless, timing and CPU, test data, env vars/secrets, browser versions, network access, time zone/locale, parallelism. Use CI traces, screenshots and logs to compare.
</details>

<details>
<summary><b>25. How would you test a login page?</b></summary>

Valid login; wrong password; unknown user; empty fields; field validation; password masking; lockout after N failures; "remember me"; forgot password; SQL injection / XSS input; session timeout; accessibility (labels, keyboard); works across browsers and mobile; API-level auth tests behind it.
</details>

## Coding exercises

Often asked in SDET interviews. Practise them in the language of the job:

1. Reverse a string / check if it is a palindrome
2. Find duplicates in an array
3. Count character or word frequency
4. FizzBuzz
5. Find the second largest number in an array
6. Validate balanced brackets `({[]})`
7. Parse a JSON API response and extract fields
8. Write a Page Object for a login page
9. Write an API test for a `POST /users` endpoint
10. Read test data from a CSV/JSON file and run a data-driven test

```ts
// Example: is it a palindrome?
const isPalindrome = (s: string): boolean => {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === [...clean].reverse().join('');
};
```

---

💡 Have a question you were asked in an interview? [Open a PR](../CONTRIBUTING.md) and add it!
