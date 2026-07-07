import { test, expect } from '@playwright/test';

import { SauceDemoUsers }  from '../utils/test-data';
 
test('login to Sauce Demo', async ({ page }) => {
 
// Go to Sauce Demo
 
//await page.goto('https://www.saucedemo.com');
 await page.goto(process.env.BASE_URL!);
// Fill in username
 
// await page.getByPlaceholder('Username').fill('standard_user');
await page.locator('#user-name').fill(process.env.SAUCEDEMO_STANDARD_USER!);
 
// Fill in password
 
// await page.getByPlaceholder('Password').fill('secret_sauce');
await page.locator('#password').fill(process.env.SAUCEDEMO_PASSWORD!);
 
// Click login button
 
await page.getByRole('button', { name: 'Login' }).click();
 
// Wait for inventory page to load
 
await page.waitForURL('**/inventory.html');
 
// Verify we're on the products page
 
await expect(page.getByText('Products')).toBeVisible();
 
});


test('Login with test data helper', async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(SauceDemoUsers.standard.username);
 
    await page.locator('#password').fill(SauceDemoUsers.standard.password);
 
    await page.locator('#login-button').click();
 
    await expect(page).toHaveURL('/inventory.html');

})