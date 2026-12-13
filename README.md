<h1 align="center">🚀 Test Automation Handbook</h1>

<p align="center">
  A complete, practical guide to test automation, from fundamentals to CI/CD.
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/duc-hub/awesome-test-automation?style=social" alt="Stars">
  <img src="https://img.shields.io/github/forks/duc-hub/awesome-test-automation?style=social" alt="Forks">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
  <img src="https://img.shields.io/github/license/duc-hub/awesome-test-automation" alt="License">
  <a href="https://github.com/duc-hub/awesome-test-automation/actions/workflows/playwright.yml"><img src="https://github.com/duc-hub/awesome-test-automation/actions/workflows/playwright.yml/badge.svg" alt="Playwright Tests"></a>
</p>

<p align="center">⭐ If this repo helps you, please give it a star. It helps others find it too!</p>

---

## 📖 About

This repository is a one-stop resource for QA engineers, SDETs and developers who want to learn and master test automation. Every topic includes clear explanations, runnable examples and real-world best practices.

**Who is this for?**
- 🐣 Beginners starting their automation journey
- 🧑‍💻 Manual testers moving into automation
- 🏗️ Engineers building scalable test frameworks
- 🎯 Anyone preparing for QA / SDET interviews

---

## 📚 Table of Contents

| # | Topic | Description |
|---|-------|-------------|
| 1 | [Fundamentals](./01-fundamentals) | Testing pyramid, test types, what to automate |
| 2 | [Playwright](./02-playwright) | Modern web E2E testing with TypeScript |
| 3 | [Selenium](./03-selenium) | WebDriver, Page Object Model, Grid |
| 4 | [Cypress](./04-cypress) | Fast front-end testing |
| 5 | [API Testing](./05-api-testing) | REST, GraphQL, Postman, REST Assured |
| 6 | [Mobile Testing](./06-mobile-testing) | Appium, real devices, emulators |
| 7 | [Performance Testing](./07-performance-testing) | k6, JMeter, load and stress testing |
| 8 | [Framework Design](./08-framework-design) | Patterns, structure, reporting, data management |
| 9 | [CI/CD](./09-ci-cd) | GitHub Actions, Jenkins, Docker, parallel runs |
| 10 | [Best Practices](./10-best-practices) | Flaky tests, locators, naming, maintenance |
| 11 | [Interview Prep](./11-interview-prep) | Common questions and answers |
| 12 | [Resources](./12-resources) | Books, courses, blogs and tools |

---

## ⚡ Quick Start

```bash
# Clone the repo
git clone https://github.com/duc-hub/awesome-test-automation.git
cd awesome-test-automation

# Example: run the Playwright tests
cd 02-playwright
npm install
npx playwright install
npx playwright test
```

The Playwright examples test the public [TodoMVC demo](https://demo.playwright.dev/todomvc) and [JSONPlaceholder](https://jsonplaceholder.typicode.com) API, so they run with no setup or accounts. They also run on every push in [GitHub Actions](./.github/workflows/playwright.yml).

---

## 📂 Repository Structure

```
awesome-test-automation/
├── 01-fundamentals/        # Pyramid, test types, what to automate
├── 02-playwright/          # Guide, runnable TS project + template for your own site (login/OTP, AI tests, scheduling)
├── 03-selenium/            # Java & Python examples, waits, POM, Grid
├── 04-cypress/             # Setup, commands, intercepts, sessions
├── 05-api-testing/         # Playwright, REST Assured, requests, Postman, GraphQL
├── 06-mobile-testing/      # Appium, Maestro, device emulation
├── 07-performance-testing/ # k6, JMeter, metrics that matter
├── 08-framework-design/    # Structure, patterns, fixtures, data, reporting
├── 09-ci-cd/               # GitHub Actions, Jenkins, GitLab, Docker, sharding
├── 10-best-practices/      # Locators, flaky tests, naming, speed
├── 11-interview-prep/      # 25 Q&As + coding exercises
└── 12-resources/           # Docs, books, courses, practice sites, tools
```

---

## 🗺️ Learning Roadmap

```
Fundamentals → Web UI (Playwright / Selenium / Cypress) → API Testing
     → Framework Design → CI/CD → Mobile & Performance → Interview Prep
```

---

## 🛠️ Tech Stack

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![Selenium](https://img.shields.io/badge/Selenium-43B02A?logo=selenium&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-17202C?logo=cypress&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?logo=postman&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

---

## 🤝 Contributing

Contributions are welcome! Read the [contributing guide](./CONTRIBUTING.md), then:

1. Fork this repository
2. Create a branch: `git checkout -b feature/your-topic`
3. Commit your changes: `git commit -m "Add: your topic"`
4. Push and open a Pull Request

Found a bug or have an idea? [Open an issue](https://github.com/duc-hub/awesome-test-automation/issues).

---

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=duc-hub/awesome-test-automation&type=Date)](https://star-history.com/#duc-hub/awesome-test-automation&Date)

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/duc-hub">Duc Vo</a><br>
  ⭐ Don't forget to star the repo if you found it useful!
</p>
