import { test, expect } from '@playwright/test';

import { SauceDemoUsers }  from '../utils/test-data';

import { LoginPage } from '../page-objects/saucedemo/LoginPage';

import { ProductsPage } from '../page-objects/saucedemo/ProductsPage';


 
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

test.describe('SauceDemo Login Tests', () => {

    test('Successful login with standard user', async ({page}) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(process.env.SAUCEDEMO_STANDARD_USER!, process.env.SAUCEDEMO_PASSWORD!);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('.title')).toHaveText('Products');


    });

    test('login fails with invalid credentials', async ({page}) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('invalid_user', 'wrong_password');
        const isErrorVisible = await loginPage.isErrorVisible();
        expect(isErrorVisible).toBeTruthy();
        const errorText = await loginPage.getErrorMessage();
        expect(errorText).toContain('Username and password do not match');
    });

    test('login fails with locked out user', async({page}) => {
         const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(process.env.SAUCEDEMO_LOCKED_USER!, process.env.SAUCEDEMO_PASSWORD!);
        const errorText = await loginPage.getErrorMessage();
        expect(errorText).toContain('Sorry, this user has been locked out');
    });

    test('Able to clean error message', async ({page}) => {
        const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong');
    await expect(loginPage.errorMessage).toBeVisible();
    await loginPage.clearError();
    await expect(loginPage.errorMessage).not.toBeVisible();

    });
});

test.describe('SauceDemo Products Tests', () => {
    test.beforeEach(async ({page}) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(process.env.SAUCEDEMO_STANDARD_USER!, process.env.SAUCEDEMO_PASSWORD!);

    });

    test('Displays all products', async ({page}) => {
        const productsPage = new ProductsPage(page);
        const productCount = await productsPage.getProductCount();
        expect(productCount).toBe(6);
    });

    test('Can add product to cart', async ({page}) => {
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCartByName('Sauce Labs Backpack');
        const cartCount = await productsPage.getCartItemCount();
        expect(cartCount).toBe('1');
        const isInCart = await productsPage.isProductInCart('Sauce Labs Backpack');
        expect(isInCart).toBeTruthy();
    });

    test('Can add multiple products to cart', async ({page}) => {
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCartByName('Sauce Labs Backpack');
        await productsPage.addProductToCartByName('Sauce Labs Bike Light');
        const cartCount = await productsPage.getCartItemCount();
        expect(cartCount).toBe('2');

    });

    test('Can remove products from cart', async({page}) => {
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCartByName('Sauce Labs Backpack');
        const cartCount = await productsPage.getCartItemCount();
        expect(await productsPage.getCartItemCount()).toBe('1');
        await productsPage.removeProductFromCartByName('Sauce Labs Backpack');
         expect(await productsPage.getCartItemCount()).toBe('0');
    });

    test('can sort products by name A-Z', async ({ page }) => {
 
const productsPage = new ProductsPage(page);
 
await productsPage.sortBy('az');
 
const productNames = await productsPage.getProductNames();
 
expect(productNames[0]).toBe('Sauce Labs Backpack');
 
});
 
test('can sort products by price low to high', async ({ page }) => {
 
const productsPage = new ProductsPage(page);
 
await productsPage.sortBy('lohi');
 
const firstProductPrice = await productsPage.getProductPrice('Sauce Labs Onesie');
 
expect(firstProductPrice).toContain('$7.99');
 
});


})