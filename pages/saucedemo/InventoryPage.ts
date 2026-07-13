import { Locator, Page } from '@playwright/test';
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
   * Business query representing verification of the current catalog header title.
   */
  async getPageTitle(): Promise<string> {
    return (await this.productTitle.innerText()) ?? '';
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
