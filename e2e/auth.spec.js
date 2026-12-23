import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';

test('signup, logout, login and delete account', async ({ page }) => {
  await page.route(/googlesyndication|doubleclick/, (route) => route.abort());

  const qa = (id) => page.locator(`[data-qa="${id}"]`);
  const email = `adithya_${Date.now()}@example.com`;
  const password = 'Test@12345';

  await new SignupPage(page).register('Adithya', email, password);
  await expect(qa('account-created')).toBeVisible();
  await qa('continue-button').click();
  await expect(page.getByText('Logged in as Adithya')).toBeVisible();

  await page.getByRole('link', { name: 'Logout' }).click();
  await qa('login-email').fill(email);
  await qa('login-password').fill(password);
  await qa('login-button').click();
  await expect(page.getByText('Logged in as Adithya')).toBeVisible();

  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(qa('account-deleted')).toBeVisible();
});