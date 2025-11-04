import { Locator, expect, test } from '@playwright/test';

export abstract class BaseControl {
  constructor(
    public readonly locator: Locator,
    public readonly name: string
  ) { }

  async click(): Promise<void> {
    await test.step(`Click ${this.name}`, async () => {
      await this.locator.click();
    });
  }

  async hover(): Promise<void> {
    await test.step(`Hover ${this.name}`, async () => {
      await this.locator.hover();
    });
  }

  async isVisible(timeout = 5000): Promise<boolean> {
    return await test.step(`Check visibility of ${this.name}`, async () => {
      try {
        await this.locator.waitFor({ state: 'visible', timeout });
        return true;
      } catch {
        return false;
      }
    });
  }

  async shouldBeVisible(timeout = 5000): Promise<void> {
    await test.step(`Assert ${this.name} is visible`, async () => {
      await expect(this.locator).toBeVisible({ timeout });
    });
  }

  async shouldBeHidden(timeout = 5000): Promise<void> {
    await test.step(`Assert ${this.name} is hidden`, async () => {
      await expect(this.locator).toBeHidden({ timeout });
    });
  }

  async waitForHidden(timeout?: number): Promise<void> {
    await test.step(`Wait for ${this.name} to be hidden`, async () => {
      await this.locator.waitFor({ state: 'hidden', timeout });
    });
  }

  async isEnabled(): Promise<boolean> {
    return await test.step(`Check if ${this.name} is enabled`, async () => {
      try {
        return await this.locator.isEnabled();
      } catch {
        return false;
      }
    });
  }

  async getText(): Promise<string> {
    return await test.step(`Get text of ${this.name}`, async () => {
      return (await this.locator.textContent())?.trim() ?? '';
    });
  }
}

