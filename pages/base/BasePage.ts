import type { Page } from '@playwright/test';
import { Button } from '../../controls';

export abstract class BasePage {
  constructor(protected readonly page: Page) { }

  get cookieAcceptButton(): Button {
    return new Button(
      this.page.getByTestId('accept-button'),
      'Cookie Accept Button'
    );
  }

  get cookieDeclineButton(): Button {
    return new Button(
      this.page.getByTestId('reject-button'),
      'Cookie Decline Button'
    );
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  async waitForURL(urlPattern: string | RegExp, options?: { timeout?: number }): Promise<void> {
    await this.page.waitForURL(urlPattern, options);
  }

  async handleCookieBanner(): Promise<void> {
    try {
      const acceptVisible = await this.cookieAcceptButton.isVisible(2000);

      if (acceptVisible) {
        await this.cookieAcceptButton.click();
      }
    } catch {
      console.info('Cookie banner not found');
    }
  }
}

