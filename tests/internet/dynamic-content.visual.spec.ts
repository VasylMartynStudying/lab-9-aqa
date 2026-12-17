import { test, expect } from '@playwright/test';

// Сторінка при кожному завантаженні показує випадкові аватари й тексти.
// Ці блоки закриваються маскою, інакше знімок ніколи не збігатиметься.
test('сторінка динамічного вмісту: знімок із маскою змінних блоків', { tag: '@visual' }, async ({ page }) => {
  await page.goto('/dynamic_content');
  await expect(page.getByRole('heading', { name: 'Dynamic Content' })).toBeVisible();

  await expect(page).toHaveScreenshot('dynamic-content.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
    mask: [page.locator('#content .large-2'), page.locator('#content .large-10')],
  });
});
