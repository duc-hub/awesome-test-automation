import { test as setup, expect } from '@playwright/test';

/**
 * Option A (LOGIN_MODE=password): signs in once at the start of each run
 * and saves the session to .auth/user.json for every other test.
 *
 * Change the URL, labels and button name to match your login page.
 * To find them: npx playwright codegen https://your-site.com/login
 */
const authFile = '.auth/user.json';

setup('authenticate', async ({ page }) => {
  const user = process.env.TEST_USER;
  const pass = process.env.TEST_PASS;
  if (!user || !pass) throw new Error('Set TEST_USER and TEST_PASS in .env (see .env.example)');

  await page.goto('/login');
  await page.getByLabel('Username').fill(user);
  await page.getByLabel('Password').fill(pass);
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Fails clearly if the login didn't work
  await expect(page).not.toHaveURL(/login/);

  await page.context().storageState({ path: authFile });
});
