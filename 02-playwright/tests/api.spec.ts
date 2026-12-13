import { test, expect } from '@playwright/test';

/**
 * Playwright can test APIs too, with no browser at all.
 * Uses the public JSONPlaceholder fake REST API.
 */
const API = 'https://jsonplaceholder.typicode.com';

test.describe('REST API with Playwright', () => {
  // API tests don't depend on the browser, so run them in one project only
  test.skip(({ browserName }) => browserName !== 'chromium', 'API tests run once');

  test('GET a single post', async ({ request }) => {
    const response = await request.get(`${API}/posts/1`);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ id: 1, userId: 1 });
    expect(typeof body.title).toBe('string');
  });

  test('POST creates a post', async ({ request }) => {
    const response = await request.post(`${API}/posts`, {
      data: { title: 'Hello', body: 'From Playwright', userId: 1 },
    });

    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject({ title: 'Hello', userId: 1 });
  });

  test('GET a missing post returns 404', async ({ request }) => {
    const response = await request.get(`${API}/posts/99999`);
    expect(response.status()).toBe(404);
  });
});
