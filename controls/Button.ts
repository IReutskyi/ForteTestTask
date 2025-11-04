import { Locator, test } from '@playwright/test';
import { BaseControl } from './BaseControl';

export class Button extends BaseControl {
  constructor(locator: Locator, name: string) {
    super(locator, name);
  }

  async clickAndWaitForNavigation(): Promise<void> {
    await test.step(`Click ${this.name} and wait for navigation`, async () => {
      await Promise.all([
        this.locator.page().waitForLoadState('networkidle'),
        this.locator.click(),
      ]);
    });
  }
}

