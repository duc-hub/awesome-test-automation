import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * LOGIN_MODE in .env picks how tests get a signed-in session:
 *   password (Option A): tests/auth.setup.ts signs in before every run
 *   otp      (Option B): reuse .auth/user.json that you saved by hand
 * Either way, every test starts already signed in from .auth/user.json.
 */
const otp = process.env.LOGIN_MODE === 'otp';
const authFile = '.auth/user.json';

// One report folder per run, e.g. reports/2026-12-12T17-45-00
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

export default defineConfig({
  testDir: './tests',
  reporter: [['html', { outputFolder: `reports/${stamp}`, open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://your-site.com',
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  projects: otp
    ? [
        // Option B: no automatic login, the saved session is reused as is
        {
          name: 'chromium',
          testIgnore: /.*\.setup\.ts/,
          use: { ...devices['Desktop Chrome'], storageState: authFile },
        },
      ]
    : [
        // Option A: run auth.setup.ts first, then every test reuses its session
        { name: 'setup', testMatch: /.*\.setup\.ts/ },
        {
          name: 'chromium',
          use: { ...devices['Desktop Chrome'], storageState: authFile },
          dependencies: ['setup'],
        },
      ],
});
