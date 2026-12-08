import { defineConfig, devices } from '@playwright/test';

const sauce = {
  baseURL: 'https://www.saucedemo.com',
  // На Swag Labs тестовий атрибут називається data-test, а не data-testid
  testIdAttribute: 'data-test',
};
const internet = { baseURL: 'https://the-internet.herokuapp.com' };
const authFile = '.auth/standard.json';

export default defineConfig({
  testDir: './tests',
  // Тег із номером шарду: за ним в об'єднаному звіті видно, де виконувався тест
  tag: process.env.SHARD ? `@shard-${process.env.SHARD}` : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  // У конвеєрі (CI=true): повторні спроби та заборона test.only
  retries: process.env.CI ? 2 : 0,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }], ['allure-playwright']],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
  },
  projects: [
    // Swag Labs: вхід виконується один раз у проєкті setup
    { name: 'setup', testMatch: /auth\.setup\.ts/, use: { ...sauce } },
    {
      name: 'chromium',
      testIgnore: /internet\//,
      use: { ...devices['Desktop Chrome'], ...sauce, storageState: authFile },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      testIgnore: /internet\//,
      use: { ...devices['Desktop Firefox'], ...sauce, storageState: authFile },
      dependencies: ['setup'],
    },
    // The Internet (набір лабораторної роботи № 7): автентифікація не потрібна
    {
      name: 'internet-chromium',
      testDir: './tests/internet',
      use: { ...devices['Desktop Chrome'], ...internet },
    },
    {
      name: 'internet-firefox',
      testDir: './tests/internet',
      use: { ...devices['Desktop Firefox'], ...internet },
    },
  ],
});
