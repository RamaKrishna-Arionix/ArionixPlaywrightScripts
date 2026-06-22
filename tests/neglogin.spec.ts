import { test, expect } from '@playwright/test';
import { loginData } from '../Utils/logindata';



test('Negative login test', async ({ page }, testInfo) => {

  await page.goto(loginData.Url);
  await page.locator('[type="email"]').click();
  await page.getByRole('textbox', { name: 'Email' }).fill(loginData.Email1);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(loginData.Password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('//div[text()="Invalid email or password"]')).toBeVisible();

  
  

});


