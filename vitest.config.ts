import { defineConfig } from 'vitest/config';

// Модульні тести: лише каталог tests/unit (UI та API виконує Playwright)
export default defineConfig({
  test: { include: ['tests/unit/**/*.test.ts'] },
});
