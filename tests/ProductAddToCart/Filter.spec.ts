import { test, expect } from '@playwright/test';
test('Filter count finding ', async ({ browser }) => {
const context = await browser.newContext({
viewport: { width: 1440, height: 1080 }
});
const page = await context.newPage();
await page.goto('https://playground.qatools.dev/');
await page.getByTestId('cta-shop').click()
await page.getByTitle('Sign in to the QA Shop with the demo account').click();
await page.locator('input#login-email').fill('demo@promptqa.test')
await page.locator('input#login-password').fill('Demo@1234')
await page.getByTestId('login-submit').click();

  const sort = page.getByTestId('sort-select');
  await expect(sort).toBeVisible({ timeout: 15000 }); // waits for render

  console.log('Dropdown count:', await sort.count());                  
  console.log('Option count:', await sort.locator('option').count());  

  await sort.selectOption('price-asc');
  await expect(sort).toHaveValue('price-asc');
  await page.waitForTimeout(8000);
});