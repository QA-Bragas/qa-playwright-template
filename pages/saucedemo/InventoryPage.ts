import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class InventoryPage extends BasePage {
  private readonly productTitle: Locator;
  private readonly inventoryItems: Locator;
  private readonly shoppingCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = this.page.getByTestId('title');
    this.inventoryItems = this.page.getByTestId('inventory-item');
    this.shoppingCartButton = this.page.getByTestId('shopping-cart-link');
  }

  /**
   * Business-oriented assertion to verify the page has loaded successfully.
   * Leverages Playwright's web-first assertion with built-in auto-waiting.
   */
  async expectLoaded(): Promise<void> {
    await expect(this.productTitle).toHaveText('Products');
  }

  /**
   * Business query representing page counting metrics for catalog elements.
   */
  async getInventoryItemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  /**
   * Business action representing transitioning to the shopping cart.
   */
  async openCart(): Promise<void> {
    await this.shoppingCartButton.click();
  }
}
