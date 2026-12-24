import { test, expect } from '@playwright/test';
test('Launch url', async ({ browser }) => {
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

const searchproduct = page.getByTestId('search-input');
await searchproduct.fill('Wireless Headphones');
await page.waitForTimeout(8000);
await searchproduct.clear();
await expect(searchproduct).toHaveValue('');
});