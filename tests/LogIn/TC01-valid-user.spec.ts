import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { URLS } from '../../constants/links';

test('Login_ValidUser_RedirectToInventory', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate(URLS.pages.home);
  await loginPage.login("standard_user", "secret_sauce");
  await expect(page).toHaveURL(URLS.pages.inventory);
});
