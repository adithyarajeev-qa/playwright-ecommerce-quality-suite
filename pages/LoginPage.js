class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]'); // was a comment
    this.errorMessage = page.getByText('Your email or password is incorrect!');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click(); // was a comment
  }
}

export { LoginPage };