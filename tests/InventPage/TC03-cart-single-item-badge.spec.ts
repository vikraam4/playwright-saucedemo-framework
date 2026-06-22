import { test, expect } from '@playwright/test';
import { URLS } from '../../constants/links';
import { BasePage } from '../../pages/BasePage';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';


test('Add Single Item - Validate Cart Count', async ({ page }) => {
  const basePage = new BasePage(page);
  const loginPage = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await loginPage.navigate(URLS.pages.home);
  await loginPage.login("standard_user", "secret_sauce");
  await basePage.click(inventory.getBagPackLocator());
  await inventory.cartBadge("1");
});
