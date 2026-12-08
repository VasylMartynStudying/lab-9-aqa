import base from './playwright.config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  ...base,
  testDir: './experiments',
  reporter: [['list']],
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
  ],
});
