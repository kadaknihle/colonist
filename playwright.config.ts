import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 90000,
  use: {
    headless: false,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});