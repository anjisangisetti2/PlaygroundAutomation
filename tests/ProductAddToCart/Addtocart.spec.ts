import { test, expect } from '@playwright/test';
test('Filter the option and Add to cart the products', async ({ browser }) => {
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

await page.getByTestId('instock-filter').click();
await page.waitForTimeout(8000);

const categoryDropDown = page.locator('#category');

await categoryDropDown.selectOption('Electronics');
await expect(categoryDropDown).toHaveValue('Electronics');
await page.getByTestId('add-to-cart-1').click();

await categoryDropDown.selectOption('Clothing');
await expect(categoryDropDown).toHaveValue('Clothing');
await page.getByTestId('add-to-cart-3').click();

await categoryDropDown.selectOption('Books');
await expect(categoryDropDown).toHaveValue('Books');
await page.getByTestId('add-to-cart-6').click();

await categoryDropDown.selectOption('Home');
await expect(categoryDropDown).toHaveValue('Home');
await page.getByTestId('add-to-cart-5').click();

await categoryDropDown.selectOption('Toys');
await expect(categoryDropDown).toHaveValue('Toys');
await page.getByTestId('add-to-cart-7').click();

await categoryDropDown.selectOption('Sports');
await expect(categoryDropDown).toHaveValue('Sports');
await page.getByTestId('add-to-cart-8').click();

});
