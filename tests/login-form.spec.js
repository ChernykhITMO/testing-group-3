const { test, expect } = require('@playwright/test');

test('JS-TC-01 — гость открывает форму через Account → Login и вводит данные', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Close Welcome Banner', exact: true }).click();
  await page.getByRole('button', { name: 'Show/hide account menu', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Go to login page', exact: true }).click();

  await expect(page).toHaveURL('/#/login');
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();

  const email = page.getByLabel('Text field for the login email', { exact: true });
  const password = page.getByLabel('Text field for the login password', { exact: true });
  const loginButton = page.getByRole('button', { name: 'Login', exact: true });

  await expect(email).toBeVisible();
  await expect(password).toBeVisible();
  await expect(loginButton).toBeVisible();

  const testEmail = 'pr7.tc01@example.test';
  const testPassword = 'DemoInput01!';
  await email.fill(testEmail);
  await password.fill(testPassword);

  await expect(email).toHaveValue(testEmail);
  await expect(password).toHaveValue(testPassword);
  await expect(password).toHaveAttribute('type', 'password');
  await expect(loginButton).toBeEnabled();
});
