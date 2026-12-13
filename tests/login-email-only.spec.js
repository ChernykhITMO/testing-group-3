const { test, expect } = require('@playwright/test');

test('JS-TC-02-B – кнопка входа недоступна, когда заполнен только Email', async ({ page }) => {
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

  const testEmail = 'test@example.com';
  await email.fill(testEmail);

  await expect(email).toBeVisible();
  await expect(email).toHaveValue(testEmail);

  await expect(password).toBeVisible();
  await expect(password).toHaveValue('');

  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeDisabled();
});
