const { randomUUID } = require('node:crypto');
const { test, expect } = require('@playwright/test');

test('JS-TC-03 — пользователь входит с корректными данными своей учебной учётки', async ({ page, browser, baseURL }) => {
  const email = `pr7.tc03.${randomUUID()}@example.test`;
  const password = 'Training2026!';

  await test.step(`Подготовить отдельную учётку ${email}`, async () => {
    const registrationContext = await browser.newContext({ baseURL });
    try {
      const registrationPage = await registrationContext.newPage();
      await registrationPage.goto('/#/login');
      await registrationPage.getByRole('button', { name: 'Close Welcome Banner', exact: true }).click();
      await registrationPage.getByRole('link', { name: 'Not yet a customer?', exact: true }).click();
      await expect(registrationPage).toHaveURL('/#/register');

      await registrationPage.getByLabel('Email address field', { exact: true }).fill(email);
      await registrationPage.getByLabel('Field for the password', { exact: true }).fill(password);
      await registrationPage.getByLabel('Field to confirm the password', { exact: true }).fill(password);
      await registrationPage.getByRole('combobox', { name: 'Selection list for the security question', exact: true }).click();
      await registrationPage.getByRole('option', { name: 'Name of your favorite pet?', exact: true }).click();
      await registrationPage.getByLabel('Field for the answer to the security question', { exact: true }).fill('Orange');
      await registrationPage.getByRole('button', { name: 'Button to complete the registration', exact: true }).click();

      await expect(registrationPage).toHaveURL('/#/login');
    } finally {
      await registrationContext.close();
    }
  });

  await test.step('Открыть форму в независимой гостевой сессии', async () => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Close Welcome Banner', exact: true }).click();
    await page.getByRole('button', { name: 'Show/hide account menu', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'Logout', exact: true })).toHaveCount(0);
    await page.getByRole('menuitem', { name: 'Go to login page', exact: true }).click();
    await expect(page).toHaveURL('/#/login');
  });

  await test.step('Войти с зарегистрированными данными', async () => {
    await page.getByLabel('Text field for the login email', { exact: true }).fill(email);
    await page.getByLabel('Text field for the login password', { exact: true }).fill(password);
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await expect(page.getByText('All Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Login', exact: true })).not.toBeVisible();
  });

  await test.step('Проверить авторизацию именно созданного пользователя', async () => {
    await page.getByRole('button', { name: 'Show/hide account menu', exact: true }).click();
    const profile = page.getByRole('menuitem', { name: 'Go to user profile', exact: true });
    await expect(profile.getByText(email, { exact: true })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Logout', exact: true })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Go to login page', exact: true })).toHaveCount(0);
  });
});
