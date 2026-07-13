import { Page, Response } from '@playwright/test';

/**
 * BasePage serves as the root class for all Page Objects in the framework.
 * It encapsulates the browser context and exposes only generic, application-agnostic actions.
 */
export abstract class BasePage {
  // TypeScript parameter properties: automatically declares and initializes the property.
  constructor(protected readonly page: Page) {}

  /**
   * Navigates to a specific path or URL. Aligns with Playwright's native API.
   * Works seamlessly with relative paths when baseURL is configured.
   * @param path The URL path or absolute URL to navigate to. Defaults to an empty string.
   */
  async goto(path = ''): Promise<Response | null> {
    return this.page.goto(path);
  }

  /**
   * Returns the current URL of the page.
   * Synchronous since Playwright's page.url() returns the cached location state synchronously.
   */
  getUrl(): string {
    return this.page.url();
  }

  /**
   * Gets the document title of the current page.
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Waits for the page's current URL to match the expected URL path, string, or regular expression.
   */
  async waitForUrl(url: string | RegExp): Promise<void> {
    await this.page.waitForURL(url);
  }

  /**
   * Waits for a specific load state (e.g., 'load', 'domcontentloaded', 'networkidle').
   */
  async waitForLoadState(state?: 'load' | 'domcontentloaded' | 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }
}
