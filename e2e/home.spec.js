import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('home page loads', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await expect(page).toHaveTitle(/Automation/);
    
});