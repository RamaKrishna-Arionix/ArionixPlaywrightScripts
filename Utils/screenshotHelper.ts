import { Page, TestInfo } from '@playwright/test';

export async function captureScreenshot(
  page: Page,
  testInfo: TestInfo,
  name: string,
  fullPage = false
) {
  await testInfo.attach(name, {
    body: await page.screenshot({ fullPage }),
    contentType: 'image/png',
  });
}