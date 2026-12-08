import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { invalidUser } from '../test-data/users';

let loginPage;

test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    await homePage.goto();
    await homePage.openLogin();
});

test('shows error for wrong password', async () => {
    await loginPage.login(invalidUser.email, invalidUser.password);
    await expect(loginPage.errorMessage).toBeVisible();
});