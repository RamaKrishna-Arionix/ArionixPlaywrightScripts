import { test, expect } from '@playwright/test';
import { loginData } from '../Utils/logindata';
import { captureScreenshot } from '../Utils/screenshotHelper';


test.only('test', async ({ page }, testInfo) => {
  await page.goto(loginData.Url);
  // await page.getByRole('textbox', { name: 'Email' }).click();
  await page.locator('[type="email"]').click();
  await page.getByRole('textbox', { name: 'Email' }).fill(loginData.Email);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(loginData.Password);
  await page.getByRole('button', { name: 'Login' }).click();
  // await captureScreenshot(page, testInfo, 'after-login');
  await page.getByRole('link', { name: 'Connectors' }).click();
  //  await captureScreenshot(page, testInfo, 'connectors-page', true);
  await expect(page.getByRole('button', { name: 'Connect', exact: true })).toBeVisible();
  await expect(page.getByText('project-managementissue-trackingsoftware-engineering Connected')).toBeVisible();
  await expect(page.locator('body')).toContainText('Dashboard');
  //  await captureScreenshot(page, testInfo, 'Dashboard-page', true);
  await page.getByRole('button', { name: 'SU Super Admin admin@arionx.' }).click();
  //  await captureScreenshot(page, testInfo, 'Sign out-page', true);
  await page.getByRole('menuitem', { name: 'Sign out' }).click();
  
  

});


