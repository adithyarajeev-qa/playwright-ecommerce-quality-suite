import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('user can search for a product', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  await productsPage.open();
  await productsPage.search('Blue Top');

  // Check the results heading and the product
  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(productsPage.productNames.first()).toHaveText('Blue Top');
});