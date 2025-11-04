import { Locator } from '@playwright/test';
import { BaseControl } from './BaseControl';

export class CustomControl extends BaseControl {
  constructor(locator: Locator, name: string) {
    super(locator, name);
  }

  async clickByCoordinates(x: number, y: number): Promise<void> {
    await this.locator.click({ position: { x, y } });
  }

  async getAttribute(attributeName: string): Promise<string | null> {
    return await this.locator.getAttribute(attributeName);
  }

  async getCssValue(propertyName: string): Promise<string> {
    return await this.locator.evaluate((el, prop) => {
      return window.getComputedStyle(el).getPropertyValue(prop);
    }, propertyName);
  }

  async scrollIntoView(): Promise<void> {
    await this.locator.scrollIntoViewIfNeeded();
  }
}

