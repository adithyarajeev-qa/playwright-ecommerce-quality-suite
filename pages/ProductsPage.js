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
}