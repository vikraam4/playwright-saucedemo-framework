import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { URLS } from '../../constants/links';

test('Login_InvalidUser', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate(URLS.pages.home);
  await loginPage.login("standard_user", "abc1234", "Username and password do not match any user in this service");
});
