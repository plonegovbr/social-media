import { defineConfig, devices } from '@playwright/test';

// Acceptance tests run against the acceptance backend of the demo package
// (`make acceptance-backend-start`, with RobotRemote enabled, so the ZODB can
// be reset between tests) and a running Volto frontend
// (`make acceptance-frontend-dev-start`). They live under `acceptance/`.
export default defineConfig({
  testDir: 'acceptance/tests',
  testMatch: ['**/*.test.ts'],
  outputDir: 'acceptance/results',
  // Run one test at a time: the tests share a single backend that is reset
  // between tests, so parallel tests would create and delete each other's
  // content.
  workers: 1,
  // Fail the build on CI if a test.only was left in the source code.
  forbidOnly: !!process.env.CI,
  // Retry on CI only.
  retries: process.env.CI ? 3 : 0,
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL: process.env.FRONTEND_URL || 'http://localhost:3000',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 1000 },
      },
    },
  ],
});
