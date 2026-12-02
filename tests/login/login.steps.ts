import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../../fixtures/fixtures';

const { Given, When, Then } = createBdd(test);


Given('I am on the login page', async ({ page }) => {
  await page.goto('/auth/login');
});


// --------------------- POSITIVE SCENARIO ------------------------
When('I login using {string} account', async ({ loginPage }, role) => {
  role === 'ADMIN' ?
    await loginPage.doLogin(process.env.ADMIN_EMAIL!, process.env.ADMIN_PASSWORD!) :
    await loginPage.doLogin(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
});

Then('I am redirected to the {string} main page', async ({ page }, role) => {
  role === 'ADMIN' ?
    await expect(page).toHaveURL('/admin/dashboard') : 
    await expect(page).toHaveURL('/account');
});

Then('I validate my {string} username is displayed in the header', async ({ loginPage }, role) => {
  role === 'ADMIN' ?
    await loginPage.navbar.getUsername(process.env.ADMIN!) :
    await loginPage.navbar.getUsername(process.env.USER!);
});


// ------------------------ NEGATIVE SCENARIOS ------------------------
When('I click login button using {string} and {string}', async ({ loginPage }, user, password) => {
  await loginPage.doLogin(user, password);
});

Then('I should remain in the login page', async ({ page }) => {
  await expect(page).toHaveURL('/auth/login');
});

Then('The error {string} should be displayed', async ({ loginPage }, msg) => {
  expect( await loginPage.getErrorMessage(msg) ).toBe(msg);
});
