// const {test} = require('@playwright/test');

import { test, expect } from '@playwright/test';


test('UI basic test', async ({ page }) => {

  await page.goto('http://34.229.42.117:3000/dashboard/context-graph');
//   await page.getByRole('link', { name: 'Get started' }).click();
//   await page.getByRole('heading', { name: 'Installation' }).isVisible(); 

  
});