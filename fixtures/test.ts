import { test as base } from '@playwright/test';
import { Pages } from '../pages/Pages';

export const test = base.extend({
  page: async ({ page }, use) => {
    Pages.initialize(page);
    await use(page);
  },
});

export { expect } from '@playwright/test';

