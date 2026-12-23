export class ProductsPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productNames = page.locator('.features_items .productinfo p');
  }

  // Open the products page
  async open() {
    await this.page.goto('https://automationexercise.com/products');
  }

  // Type a product name and click search
  async search(productName) {
    await this.searchBox.fill(productName);
    await this.searchButton.click();
  }
   // Add the first product in the list, then open the cart
  async addFirstProductToCart() {
    await this.page.locator('.features_items .productinfo .add-to-cart').first().click();
    await this.page.getByRole('link', { name: 'View Cart' }).click();
  }   // Add the first product in the list, then open the cart
  async addFirstProductToCart() {
    // Wait until the page and its scripts have fully loaded
    await this.page.waitForLoadState('load');
    await this.page.locator('.features_items .productinfo .add-to-cart').first().click();
    await this.page.getByRole('link', { name: 'View Cart' }).click();
  }
}