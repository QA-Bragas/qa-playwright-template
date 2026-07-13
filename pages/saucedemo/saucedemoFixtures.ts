import { test as baseTest } from '../../fixtures';
import { LoginPage } from './LoginPage';
import { InventoryPage } from './InventoryPage';

export interface SauceDemoFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
}

// Extends the core framework runner to add SauceDemo page objects.
// Keeps the global test run capability but limits these UI components to SauceDemo tests only.
export const test = baseTest.extend<SauceDemoFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect } from '../../fixtures';
