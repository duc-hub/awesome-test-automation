# 🌲 Cypress

[Cypress](https://www.cypress.io) is a JavaScript end-to-end and component testing tool that runs **inside the browser**, next to your app. It's known for a great developer experience: time-travel debugging, automatic waiting and live reload.

## Cypress vs Playwright at a glance

| | Cypress | Playwright |
|---|---|---|
| Languages | JavaScript / TypeScript | TS/JS, Python, Java, .NET |
| Browsers | Chrome family, Firefox, WebKit (experimental) | Chromium, Firefox, WebKit |
| Multiple tabs / windows | Limited | Full support |
| Runs | Inside the browser | Out of process, over CDP / protocols |
| Parallel | Via Cypress Cloud or CI split | Built in, free |
| Component testing | ✅ First-class | ✅ Experimental |
| Debugging | Time-travel in the Test Runner | Trace Viewer, UI mode |

## 🚀 Quick start

```bash
mkdir cypress-demo && cd cypress-demo
npm init -y
npm install -D cypress
npx cypress open    # interactive runner, creates the folder structure
npx cypress run     # headless, for CI
```

`cypress.config.ts`:

```ts
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://demo.playwright.dev/todomvc',
    video: false,
  },
});
```

`cypress/e2e/todo.cy.ts`:

```ts
describe('TodoMVC', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('adds a todo', () => {
    cy.get('.new-todo').type('Learn Cypress{enter}');
    cy.get('[data-testid="todo-title"]').should('have.text', 'Learn Cypress');
  });

  it('completes a todo', () => {
    cy.get('.new-todo').type('Learn Cypress{enter}');
    cy.get('[data-testid="todo-item"] .toggle').check();
    cy.get('[data-testid="todo-item"]').should('have.class', 'completed');
  });
});
```

## 🧠 Key concepts

**Commands are queued, not awaited.** Don't use `async/await` with `cy` commands, and don't store results in variables. Use `.then()` or aliases:

```ts
cy.get('[data-testid="total"]').invoke('text').as('total');
cy.get('@total').should('eq', '$18.00');
```

**Retry-ability.** `cy.get(...).should(...)` retries until the assertion passes or the timeout ends, so you don't need manual waits.

**Network stubbing with `cy.intercept`:**

```ts
cy.intercept('GET', '/api/users', { fixture: 'users.json' }).as('getUsers');
cy.visit('/users');
cy.wait('@getUsers');
```

**Custom commands** (`cypress/support/commands.ts`):

```ts
Cypress.Commands.add('login', (user: string, pass: string) => {
  cy.session([user, pass], () => {
    cy.visit('/login');
    cy.get('#username').type(user);
    cy.get('#password').type(pass, { log: false });
    cy.get('button[type=submit]').click();
    cy.url().should('not.include', '/login');
  });
});
```

`cy.session` caches the login across tests, like Playwright's `storageState`.

## ✅ Tips

- Select by `data-cy` / `data-testid`, not by CSS classes used for styling.
- Never `cy.wait(5000)`. Wait on an alias (`cy.wait('@getUsers')`) or an assertion.
- Reset state through the API in `beforeEach`, not through the UI.
- Keep each test independent; Cypress clears cookies and storage between tests.

## 📚 Learn more

- [Cypress docs](https://docs.cypress.io)
- [Cypress best practices](https://docs.cypress.io/app/core-concepts/best-practices)
- [Cypress Real World App](https://github.com/cypress-io/cypress-realworld-app)
