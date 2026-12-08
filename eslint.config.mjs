import js from '@eslint/js';
import playwright from 'eslint-plugin-playwright';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['playwright-report/', 'test-results/', 'blob-report/', 'all-blob-reports/', 'allure-results/', 'allure-report/']),
  js.configs.recommended,
  tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } },
  {
    files: ['tests/**/*.ts', 'experiments/**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      // Фікстура Playwright без залежностей оголошується як async ({}, use)
      'no-empty-pattern': 'off',
    },
  },
);
