# 🤝 Contributing

Thanks for helping make this the best free test automation guide on GitHub! Every contribution counts, from fixing a typo to adding a whole new topic.

## Ways to contribute

- 🐛 **Fix** a mistake, broken link or outdated example
- ✍️ **Improve** an explanation or add a missing example
- 🧪 **Add** a runnable example (Playwright, Selenium, Cypress, API, k6...)
- ❓ **Share** an interview question in [11-interview-prep](./11-interview-prep)
- 📚 **Suggest** a great resource in [12-resources](./12-resources)
- 💡 **Request** a topic by [opening an issue](https://github.com/duc-hub/awesome-test-automation/issues/new/choose)

## How to submit a change

1. **Fork** the repository and clone your fork.
2. Create a branch: `git checkout -b add/cypress-network-example`
3. Make your change (see the guidelines below).
4. Commit with a clear message: `git commit -m "Add: Cypress network stubbing example"`
5. Push and **open a Pull Request** against `main`. Fill in the PR template.

Small, focused PRs are reviewed fastest. For a big change, open an issue first so we can agree on the approach.

## Content guidelines

- **Practical over theoretical**: show code that works, then explain it.
- **Keep examples small** and focused on one idea.
- **Runnable examples** go in the topic folder with their own `package.json` / `pom.xml` / `requirements.txt` and a "How to run" section. They must pass locally.
- Only automate **public demo sites** meant for practice (see [12-resources](./12-resources#-practice-sites-safe-to-automate)), never real sites you don't own.
- **No secrets**: no real passwords, tokens or `.env` files.
- Link to **official docs** for details instead of copying them.
- Resources must be free or widely recognised, and not self-promotion only.

## Style

- Markdown headings start at `#` for the page title, `##` for sections.
- Use fenced code blocks with a language: ```` ```ts ````, ```` ```java ````, ```` ```bash ````.
- Prefer tables for comparisons and lists for steps.
- Write in plain, simple English. Many readers are not native speakers.

## Commit message prefixes

| Prefix | Use for |
|---|---|
| `Add:` | New content or example |
| `Update:` | Improving existing content |
| `Fix:` | Corrections, broken links, bugs in examples |
| `Docs:` | README, CONTRIBUTING, templates |

## Code of conduct

Be kind, respectful and constructive. Everyone here is learning. Harassment or disrespectful behaviour is not tolerated.

---

⭐ If you like the project, starring it helps others find it. Thank you!
