import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30000,
  fullyParallel: true,
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'legacy', testDir: './legacy' },
    { name: 'refactored', testDir: './refactored/tests' },
  ],
});
