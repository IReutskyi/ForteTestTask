import { Locator, expect, test } from '@playwright/test';
import { BaseControl } from './BaseControl';

export class Label extends BaseControl {
  constructor(locator: Locator, name: string) {
    super(locator, name);
  }

  async shouldHaveText(expectedText: string | RegExp): Promise<void> {
    await test.step(`Assert ${this.name} has text "${expectedText}"`, async () => {
      await expect(this.locator).toHaveText(expectedText);
    });
  }

  async shouldContainText(expectedText: string): Promise<void> {
    await test.step(`Assert ${this.name} contains text "${expectedText}"`, async () => {
      await expect(this.locator).toContainText(expectedText);
    });
  }

  async getFullText(): Promise<string> {
    return await test.step(`Get full text of ${this.name}`, async () => {
      return (await this.locator.textContent())?.trim() ?? '';
    });
  }
}

