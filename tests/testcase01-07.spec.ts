import { test, expect } from '@playwright/test';

test('TC01: Form Authentication - Login successful with valid credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByLabel('username').fill('tomsmith');
  await page.getByLabel('password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[id="flash"]')).toContainText('You logged into a secure area!');
});
test('TC02: Form Authentication - Login fail with invalid credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByLabel('username').fill('toms');
  await page.getByLabel('password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[id="flash"]')).toContainText('Your username is invalid!');
});
test('TC03: Checkboxes - Check to a box', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const checkbox1 = page.getByRole('checkbox').first();
  await checkbox1.check({force: true});
  await expect(checkbox1).toBeChecked();
  const checkbox2 = page.getByRole('checkbox').last();
  await checkbox2.check({force: true});
  await expect(checkbox2).toBeChecked();
});
test('TC04: Dropdown - Select single option', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.getByRole('combobox').selectOption('Option 1');
  await expect(page.getByRole('combobox')).toHaveValue('1');
});
test('TC05: Dropdown - Select multiple options', async ({ page }) => {
  await page.goto('https://output.jsbin.com/osebed/2');
  const fruits = page.locator('[id="fruits"]');
  await fruits.selectOption(['apple', 'banana']);
  await expect(fruits).toHaveValues(['banana', 'apple']);
});
test('TC06: Hyperlink - Status codes navigation', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/status_codes');

  await page.getByRole('link', { name: '200' }).click();
  await expect(page.getByText('200 status code')).toBeVisible();
  await page.getByRole('link', { name: 'here' }).click();

  await page.getByRole('link', { name: '301' }).click();
  await expect(page.getByText('301 status code')).toBeVisible();
  await page.getByRole('link', { name: 'here' }).click();

  await page.getByRole('link', { name: '404' }).click();
  await expect(page.getByText('404 status code')).toBeVisible();
  await page.getByRole('link', { name: 'here' }).click();

  await page.getByRole('link', { name: '500' }).click();
  await expect(page.getByText('500 status code')).toBeVisible();
  await page.getByRole('link', { name: 'here' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes');
});
test('TC07: Upload a file', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.locator('[id="file-upload"]').setInputFiles('download/bb.txt');
  await page.getByRole('button', { name: 'Upload' }).click();
  await expect(page.locator('[id="uploaded-files"]')).toContainText('bb.txt');
});