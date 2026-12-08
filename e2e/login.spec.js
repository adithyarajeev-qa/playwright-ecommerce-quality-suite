import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test('shows error for wrong password', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.goto();
    await homePage.openLogin();
    await loginPage.login('wrong.user@example.com', 'WrongPass123');

    await expect(loginPage.errorMessage).toBeVisible();
});