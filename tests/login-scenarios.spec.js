const { test, expect } = require("@playwright/test");

const sauceDemoLocators = (page) => ({
  username: page.getByPlaceholder("Username"),
  password: page.getByPlaceholder("Password"),
  loginButton: page.getByRole("button", { name: "Login" }),
  errorMessage: page.locator('[data-test="error"]'),
  productsTitle: page.getByText("Products", { exact: true }),
});

async function openLoginPage(page) {
  await page.goto("https://www.saucedemo.com/");
}

async function submitLogin(page, username, password) {
  const locators = sauceDemoLocators(page);
  await locators.username.fill(username);
  await locators.password.fill(password);
  await locators.loginButton.click();
  return locators;
}

test("valid credentials log in and display the Products page", async ({ page }) => {
  await openLoginPage(page);

  await submitLogin(page, "standard_user", "secret_sauce");

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(sauceDemoLocators(page).productsTitle).toBeVisible();
});

test("invalid username displays a login error", async ({ page }) => {
  await openLoginPage(page);

  const locators = await submitLogin(page, "invalid_user", "secret_sauce");

  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await expect(locators.errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service"
  );
});

test("invalid password displays a login error", async ({ page }) => {
  await openLoginPage(page);

  const locators = await submitLogin(page, "standard_user", "invalid_password");

  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await expect(locators.errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service"
  );
});

test("empty username and password display a required-field error", async ({ page }) => {
  await openLoginPage(page);

  const locators = sauceDemoLocators(page);
  await locators.loginButton.click();

  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await expect(locators.errorMessage).toHaveText("Epic sadface: Username is required");
});

test("invalid login shows a visible, dismissible error message", async ({ page }) => {
  await openLoginPage(page);

  const locators = await submitLogin(page, "invalid_user", "invalid_password");

  await expect(locators.errorMessage).toBeVisible();
  await expect(locators.errorMessage).toContainText("Epic sadface:");
  await expect(locators.errorMessage).toContainText(
    "Username and password do not match any user in this service"
  );

  await locators.errorMessage.locator('button[data-test="error-button"]').click();
  await expect(locators.errorMessage).toBeHidden();
});
