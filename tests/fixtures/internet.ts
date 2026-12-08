import { test as base, expect, type Page } from '@playwright/test';
import { DropdownPage } from '../pages/internet/dropdown.page';
import { CheckboxesPage } from '../pages/internet/checkboxes.page';
import { SliderPage } from '../pages/internet/slider.page';
import { TablesPage } from '../pages/internet/tables.page';
import { AlertsPage } from '../pages/internet/alerts.page';
import { DynamicLoadingPage } from '../pages/internet/dynamic-loading.page';
import { UploadPage } from '../pages/internet/upload.page';
import { DownloadPage } from '../pages/internet/download.page';
import { WindowsPage } from '../pages/internet/windows.page';
import { EditorPage } from '../pages/internet/editor.page';
import { SecureLoginPage } from '../pages/internet/secure-login.page';
import { SecureAreaPage } from '../pages/internet/secure-area.page';

type Fixtures = {
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  sliderPage: SliderPage;
  tablesPage: TablesPage;
  alertsPage: AlertsPage;
  dynamicPage: DynamicLoadingPage;
  uploadPage: UploadPage;
  downloadPage: DownloadPage;
  windowsPage: WindowsPage;
  editorPage: EditorPage;
  secureLogin: SecureLoginPage;
  secureArea: SecureAreaPage;
};

type Openable = { open(): Promise<void> };

/** Фікстура «створити сторінковий об’єкт і відкрити його сторінку». */
function opened<T extends Openable>(PageObject: new (page: Page) => T) {
  return async ({ page }: { page: Page }, use: (value: T) => Promise<void>) => {
    const object = new PageObject(page);
    await object.open();
    await use(object);
  };
}

export const test = base.extend<Fixtures>({
  dropdownPage: opened(DropdownPage),
  checkboxesPage: opened(CheckboxesPage),
  sliderPage: opened(SliderPage),
  tablesPage: opened(TablesPage),
  alertsPage: opened(AlertsPage),
  dynamicPage: opened(DynamicLoadingPage),
  uploadPage: opened(UploadPage),
  downloadPage: opened(DownloadPage),
  windowsPage: opened(WindowsPage),
  editorPage: opened(EditorPage),
  secureLogin: opened(SecureLoginPage),
  secureArea: async ({ page }, use) => { await use(new SecureAreaPage(page)); },
});

export { expect };
