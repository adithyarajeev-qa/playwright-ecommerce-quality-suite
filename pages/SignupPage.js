export class SignupPage {
  constructor(page) {
    this.page = page;
    this.qa = (id) => page.locator(`[data-qa="${id}"]`);
  }

  async register(name, email, password) {
    await this.page.goto('https://automationexercise.com/login');
    await this.qa('signup-name').fill(name);
    await this.qa('signup-email').fill(email);
    await this.qa('signup-button').click();

    await this.qa('password').fill(password);
    await this.qa('first_name').fill(name);
    await this.qa('last_name').fill('Test');
    await this.qa('address').fill('1 Test Street');
    await this.qa('country').selectOption('India');
    await this.qa('state').fill('Kerala');
    await this.qa('city').fill('Kochi');
    await this.qa('zipcode').fill('682001');
    await this.qa('mobile_number').fill('9999999999');
    await this.qa('create-account').click();
  }
}