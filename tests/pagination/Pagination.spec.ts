import { test, expect } from '@playwright/test';
test('Pagination need to check ', async ({ browser }) => {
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

await page.getByTestId('page-prev').scrollIntoViewIfNeeded();
await page.waitForTimeout(8000);

const leftprevarrowdisable = page.getByTestId('page-prev')
await expect(leftprevarrowdisable).toBeDisabled();

const rightnextarrowenable = page.getByTestId('page-next')
await expect(rightnextarrowenable).toBeEnabled();

await page.getByTestId('page-2').click();

await expect(leftprevarrowdisable).toBeEnabled();
await expect(rightnextarrowenable).toBeDisabled();

});