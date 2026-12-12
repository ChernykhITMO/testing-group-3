const { test, expect } = require('@playwright/test');

test('JS-TC-02-C — кнопка входа недоступна, когда заполнен только Password', async ({ page }) => {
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

  const testPassword = 'DemoInput02C!';
  await password.fill(testPassword);

  await expect(email).toBeVisible();
  await expect(email).toHaveValue('');

  await expect(password).toBeVisible();
  await expect(password).toHaveValue(testPassword);

  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeDisabled();
});
