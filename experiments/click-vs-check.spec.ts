import { test, expect } from '@playwright/test';

// Експеримент: стан прапорця після повторної дії залежить від методу.
// Перший прапорець на сторінці спочатку вимкнений, другий — увімкнений.
test.describe('click() проти check()', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/checkboxes');
  });

  test('click() двічі поспіль перемикає стан туди й назад', async ({ page }) => {
    const box = page.locator('#checkboxes input').nth(0);
    await box.click();
    console.log('click #1 ->', await box.isChecked());
    await box.click();
    console.log('click #2 ->', await box.isChecked());
    await expect(box).toBeChecked(); // впаде: після двох кліків прапорець знову вимкнений
  });

  test('check() двічі поспіль залишає стан увімкненим', async ({ page }) => {
    const box = page.locator('#checkboxes input').nth(0);
    await box.check();
    console.log('check #1 ->', await box.isChecked());
    await box.check();
    console.log('check #2 ->', await box.isChecked());
    await expect(box).toBeChecked();
  });

  test('click() на другому прапорці (початково увімкнений) вимикає його', async ({ page }) => {
    const box = page.locator('#checkboxes input').nth(1);
    await box.click();
    console.log('click on checked ->', await box.isChecked());
    await expect(box).toBeChecked(); // впаде
  });
});
