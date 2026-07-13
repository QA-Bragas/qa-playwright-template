import { test, expect } from '../../pages/saucedemo/saucedemoFixtures';

test.describe('SauceDemo - Login and Inventory E2E Validation', () => {
  test('should successfully log in and display catalog products', async ({
    loginPage,
    inventoryPage,
  }) => {
    // 1. Navigate to the application home/login page
    await loginPage.open();

    // 2. Perform the login business action (uses standard credentials by default)
    await loginPage.login();

    // 3. Wait for the URL transition to confirm successful authentication redirection
    await inventoryPage.waitForUrl(/\/inventory\.html$/);

    // 4. Assert the URL contains '/inventory.html'
    expect(inventoryPage.getUrl()).toContain('/inventory.html');

    // 5. Assert the inventory page has loaded successfully
    await inventoryPage.expectLoaded();

    // 6. Assert the catalog inventory list contains exactly 6 products
    const productCount = await inventoryPage.getInventoryItemCount();
    expect(productCount).toBe(6);
  });
});
