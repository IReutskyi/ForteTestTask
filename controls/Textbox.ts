import { Locator, test } from '@playwright/test';
import { BaseControl } from './BaseControl';

export class Textbox extends BaseControl {
  constructor(locator: Locator, name: string) {
    super(locator, name);
  }

  async fill(value: string): Promise<void> {
    await test.step(`Fill ${this.name} with "${value}"`, async () => {
      await this.locator.fill(value);
    });
  }

  async clear(): Promise<void> {
    await test.step(`Clear ${this.name}`, async () => {
      await this.locator.fill('');
    });
  }

  async pressKey(key: string): Promise<void> {
    await test.step(`Press ${key} in ${this.name}`, async () => {
      await this.locator.press(key);
    });
  }

  async getValue(): Promise<string> {
    return await test.step(`Get value of ${this.name}`, async () => {
      return await this.locator.inputValue();
    });
  }
}

