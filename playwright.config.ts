import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Where your tests are located
  testDir: './tests',

  // Run tests sequentially
  fullyParallel: true,

  // Always use 1 worker
  workers: 1,

  // Reporter
  reporter: 'html',

  // Global settings for all tests
  use: {
    headless: false,              // 👈 unchanged
    trace: 'on-first-retry',      // 👈 unchanged

    // ✅ ADD THESE TWO LINES
    screenshot: 'on',             // screenshot for SUCCESS & FAILURE
    //video: 'on',                  // video for SUCCESS & FAILURE
  },

  // Only ONE browser: Chromium (Desktop Chrome)
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});