import { Locator, test } from '@playwright/test';
import { BaseControl } from './BaseControl';

export class Link extends BaseControl {
  constructor(locator: Locator, name: string) {
    super(locator, name);
  }

  async click(): Promise<void> {
    await test.step(`Click link ${this.name}`, async () => {
      if (await this.isEnabled()) {
        await this.locator.click();
      } else {
        throw new Error(`Link ${this.name} is disabled and cannot be clicked`);
      }
    });
  }

  async getLinkText(): Promise<string> {
    return await test.step(`Get text of link ${this.name}`, async () => {
      return (await this.locator.textContent())?.trim() ?? '';
    });
  }

  async getHref(): Promise<string | null> {
    return await test.step(`Get href of link ${this.name}`, async () => {
      return await this.locator.getAttribute('href');
    });
  }

  async clickAndWaitForNavigation(): Promise<void> {
    await test.step(`Click link ${this.name} and wait for navigation`, async () => {
      await Promise.all([
        this.locator.page().waitForLoadState('networkidle'),
        this.locator.click(),
      ]);
    });
  }
}

