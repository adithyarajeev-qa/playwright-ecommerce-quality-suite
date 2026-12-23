import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('user can add a product to the cart', async ({ page }) => {
  // Block ads so they don't cover the buttons
  await page.route(/googlesyndication|doubleclick/, (route) => route.abort());

  const productsPage = new ProductsPage(page);

  await productsPage.open();
  await productsPage.search('Blue Top');
  // Wait for the search results to load before adding to cart
  await expect(page.getByText('Searched Products')).toBeVisible();
  await productsPage.addFirstProductToCart();
  // Check the product is in the cart
  await expect(page.locator('.cart_description h4 a')).toHaveText('Blue Top');
});
