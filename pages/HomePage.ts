import type { Page } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { HeaderPage } from './components/HeaderPage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get header(): HeaderPage {
    return new HeaderPage(this.page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.handleCookieBanner();
  }
}
