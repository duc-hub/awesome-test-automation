# 🔌 API Testing

API tests check the service layer directly: no browser, no UI. They are **faster and more stable** than UI tests and catch most business-logic bugs. In the [testing pyramid](../01-fundamentals) they sit in the middle, and most teams should have more of them than E2E tests.

## What to check in an API test

- ✅ **Status code**: 200, 201, 204, 400, 401, 403, 404, 409, 422, 500
- ✅ **Response body**: values, types and required fields
- ✅ **Schema / contract**: the shape matches the spec (OpenAPI, JSON Schema)
- ✅ **Headers**: `Content-Type`, caching, CORS, auth headers
- ✅ **Error handling**: bad input returns a helpful 4xx, not a 500
- ✅ **Auth**: no token → 401, wrong role → 403
- ✅ **Side effects**: a POST really creates the record (GET it back)
- ✅ **Response time**: within an agreed budget

## HTTP methods refresher

| Method | Purpose | Idempotent | Typical success |
|---|---|---|---|
| GET | Read | ✅ | 200 |
| POST | Create | ❌ | 201 |
| PUT | Replace | ✅ | 200 / 204 |
| PATCH | Partial update | ❌ (usually) | 200 |
| DELETE | Remove | ✅ | 204 |

## 🎭 Playwright (TypeScript)

Runnable example: [`02-playwright/tests/api.spec.ts`](../02-playwright/tests/api.spec.ts)

```ts
test('creates a post', async ({ request }) => {
  const res = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'Hello', body: 'World', userId: 1 },
  });
  expect(res.status()).toBe(201);
  expect(await res.json()).toMatchObject({ title: 'Hello' });
});
```

## ☕ REST Assured (Java)

```java
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

@Test
void getsPost() {
    given()
        .baseUri("https://jsonplaceholder.typicode.com")
    .when()
        .get("/posts/1")
    .then()
        .statusCode(200)
        .body("id", equalTo(1))
        .body("title", not(emptyString()));
}
```

## 🐍 Python (requests + pytest)

```python
import requests

BASE = "https://jsonplaceholder.typicode.com"

def test_get_post():
    r = requests.get(f"{BASE}/posts/1", timeout=10)
    assert r.status_code == 200
    assert r.json()["id"] == 1

def test_missing_post_returns_404():
    r = requests.get(f"{BASE}/posts/99999", timeout=10)
    assert r.status_code == 404
```

## 📮 Postman + Newman

Write requests and tests in Postman, then run the exported collection in CI with Newman:

```js
// Postman "Tests" tab
pm.test('status is 200', () => pm.response.to.have.status(200));
pm.test('has an id', () => pm.expect(pm.response.json().id).to.eql(1));
```

```bash
npm install -g newman
newman run my-collection.json -e staging.env.json --reporters cli,junit
```

## 🔷 GraphQL

GraphQL usually returns **200 even on errors**, so always check the `errors` array:

```ts
const res = await request.post('/graphql', {
  data: { query: '{ user(id: 1) { id name } }' },
});
const body = await res.json();
expect(body.errors).toBeUndefined();
expect(body.data.user.id).toBe('1');
```

## 📜 Schema validation

Validate responses against a JSON Schema so a renamed or missing field fails fast (e.g. with [Ajv](https://ajv.js.org) in JS, `jsonschema` in Python, or `matchesJsonSchemaInClasspath` in REST Assured).

## 🤝 Contract testing

When many services talk to each other, [Pact](https://pact.io) lets the **consumer** record its expectations and the **provider** verify them in its own pipeline, so breaking changes are caught before deployment.

## ✅ Tips

- Create test data through the API, then clean it up. Don't depend on shared records.
- Keep base URLs and tokens in environment variables, never in the code.
- Test the unhappy paths: they find more bugs than the happy path.

## 📚 Learn more

- [Playwright API testing](https://playwright.dev/docs/api-testing)
- [REST Assured](https://rest-assured.io)
- [Postman Learning Center](https://learning.postman.com)
- [Pact docs](https://docs.pact.io)
