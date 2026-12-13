import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// playwright-bdd reads your .feature files and step definitions, and `npx bddgen`
// turns them into ordinary Playwright tests in .features-gen/ (generated, never edit it).
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['steps/**/*.ts', 'fixtures/**/*.ts'],
});

export default defineConfig({
  testDir,

  // Run one scenario at a time: easier to follow while learning.
  fullyParallel: false,
  workers: 1,

  // No retries locally, so a failure shows up straight away. One retry on CI.
  retries: process.env.CI ? 1 : 0,
  // On CI, fail if someone left an @only tag or test.only in the code.
  forbidOnly: !!process.env.CI,

  // 'list' prints progress in the terminal; 'html' builds the report you open with `npm run report`.
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // TODO: put your test website's address here. Then page.goto('/') opens it.
    // baseURL: 'https://your-test-site.example.com',

    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
