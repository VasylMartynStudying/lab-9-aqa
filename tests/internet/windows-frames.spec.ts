import { test, expect } from '../fixtures/internet';

test('відкриття посилання в новій вкладці', async ({ windowsPage }) => {
  const newWindow = await windowsPage.openNewWindow();

  await expect(newWindow.heading).toHaveText('New Window');
  // Вихідна вкладка залишається доступною
  await expect(windowsPage.heading).toHaveText('Opening a new window');
  await newWindow.close();
});

test('введення тексту у вбудованому редакторі', async ({ editorPage }) => {
  await editorPage.replaceText('Текст, уведений автотестом');
  await expect(editorPage.body).toContainText('Текст, уведений автотестом');
});
