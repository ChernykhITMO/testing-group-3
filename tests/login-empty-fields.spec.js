const { test, expect } = require('@playwright/test');

test('JS-TC-02-A — кнопка входа недоступна при пустых Email и Password', async ({ page }) => {
  await page.goto('/#/login');

  await page.getByRole('button', {
    name: 'Close Welcome Banner',
    exact: true,
  }).click();

  const email = page.getByLabel('Text field for the login email', {
    exact: true,
  });
  const password = page.getByLabel('Text field for the login password', {
    exact: true,
  });
  const loginButton = page.getByRole('button', {
    name: 'Login',
    exact: true,
  });

  await expect(email).toBeVisible();
  await expect(email).toHaveValue('');

  await expect(password).toBeVisible();
  await expect(password).toHaveValue('');

  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeDisabled();
});
