import { expect, test } from '@playwright/test';

const email = process.env.TEST_EMAIL ?? 'ichiro@example.com';
const password = process.env.TEST_PASSWORD ?? 'password';

test('登録済みユーザーでログインできる', async ({ page }) => {
  await page.goto('./');

  await page.locator('#navbarNav').getByRole('button', { name: 'ログイン', exact: true }).click();
  await expect(page).toHaveURL(/\/ja\/login\.html$/);

  await page.getByLabel('メールアドレス').fill(email);
  await page.getByLabel('パスワード').fill(password);
  await page
    .locator('#login-form')
    .getByRole('button', { name: 'ログイン', exact: true })
    .click();

  await expect(page).toHaveURL(/\/ja\/mypage\.html(?:\?.*)?$/);
  await expect(page.getByRole('heading', { name: 'マイページ' })).toBeVisible();
  await expect(page.getByText(email, { exact: true })).toBeVisible();
});
