import { test as baseTest } from '@playwright/test';

// Currently empty (YAGNI) as we don't have custom core fixtures yet.
// Re-exporting baseTest directly ensures a single entrypoint that can be extended in the future.
export const test = baseTest;
export { expect } from '@playwright/test';
