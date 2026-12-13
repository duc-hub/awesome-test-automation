# 🔁 CI/CD for Test Automation

Tests are only valuable when they run **automatically on every change**. Continuous Integration runs your suite on each push or pull request and blocks merges that break things.

## Where tests fit in a pipeline

```
push / PR ─► lint + unit tests ─► build ─► API tests ─► E2E smoke ─► deploy to staging
                                                                         │
                                       nightly: full E2E + performance ◄─┘
```

- **Every PR**: lint, unit, API and a fast E2E smoke suite (minutes)
- **After merge / nightly**: full regression, cross-browser, performance
- **After deploy**: smoke tests against the live environment

## 🐙 GitHub Actions (Playwright)

This repo runs its own Playwright examples on every push. See [`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml):

```yaml
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: 02-playwright
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v7
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: 02-playwright/playwright-report/
          retention-days: 30
```

### Sharding across machines

```yaml
strategy:
  fail-fast: false
  matrix:
    shard: [1/4, 2/4, 3/4, 4/4]
steps:
  - run: npx playwright test --shard=${{ matrix.shard }}
```

### Secrets

Store credentials in **Settings → Secrets and variables → Actions**, then:

```yaml
- run: npx playwright test
  env:
    TEST_USER: ${{ secrets.TEST_USER }}
    TEST_PASS: ${{ secrets.TEST_PASS }}
```

## 🤵 Jenkins (declarative pipeline)

```groovy
pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.66.0-noble' } }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'npx playwright test' } }
  }
  post {
    always {
      junit 'results/junit.xml'
      archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
    }
  }
}
```

> Match the Docker image tag to your `@playwright/test` version.

## 🐳 Docker

Run tests in the same environment everywhere:

```bash
docker run --rm -v "$PWD":/work -w /work mcr.microsoft.com/playwright:v1.66.0-noble \
  sh -c "npm ci && npx playwright test"
```

For Selenium, use [Selenium Grid images](https://github.com/SeleniumHQ/docker-selenium) with `docker compose`.

## 🦊 GitLab CI

```yaml
e2e:
  image: mcr.microsoft.com/playwright:v1.66.0-noble
  script:
    - npm ci
    - npx playwright test
  artifacts:
    when: always
    paths: [playwright-report/]
```

## ✅ Tips

- Keep the PR suite **under 10 minutes**, or people stop waiting for it.
- Use **retries in CI only** (`retries: process.env.CI ? 2 : 0`), and track tests that needed a retry; they're flaky.
- Always upload reports and traces as **artifacts**, even when tests pass.
- Pin browser and tool versions so a new release doesn't break the build overnight.
- Make the build **fail** on test failure. A red build nobody looks at is worse than none.
- Schedule nightly runs with `on: schedule: - cron: '0 2 * * *'`.

## 📚 Learn more

- [Playwright CI guide](https://playwright.dev/docs/ci)
- [GitHub Actions docs](https://docs.github.com/actions)
- [Jenkins pipeline syntax](https://www.jenkins.io/doc/book/pipeline/syntax/)
