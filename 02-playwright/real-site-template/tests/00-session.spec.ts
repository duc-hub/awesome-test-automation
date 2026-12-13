import { test, expect } from '@playwright/test';

/**
 * Runs first (file names sort alphabetically). With Option B (OTP), the saved
 * session eventually expires: this test fails with a clear name instead of
 * every other test failing mysteriously. When it fails, save the session again:
 *   npm run save-session -- https://your-site.com
 */
test('session still valid', async ({ page }) => {
  await page.goto('/');
  await expect(page).not.toHaveURL(/login/);
});
