import { test, expect } from '@playwright/test';
test('home page loads', async ({ page })=> {
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation/);
});