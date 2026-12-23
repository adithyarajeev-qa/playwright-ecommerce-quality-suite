# E-commerce Test Automation Suite

UI tests for [automationexercise.com](https://automationexercise.com), built with Playwright and JavaScript.

## What is tested
- Home page loads
- Login with a wrong password shows an error
- Signup, logout, login and account deletion
- Product search
- Add to cart

## Highlights
- Page Object Model
- Unique test data for each signup
- Tests run on every push using GitHub Actions

## How to run
```bash
npm ci
npx playwright install chromium
npx playwright test --project=chromium
npx playwright show-report
```# playwright-ecommerce-quality-suite