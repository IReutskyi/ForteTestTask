import type { Page } from '@playwright/test';
import { test } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { Textbox, Button, CustomControl } from '../../controls';
import { Pages } from '../Pages';

export class HeaderPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get searchBox(): Textbox {
    return new Textbox(
      this.page.getByTestId('suggestion-search'),
      'IMDb Search Box'
    );
  }

  get menuButton(): Button {
    return new Button(
      this.page.getByLabel('Open navigation drawer'),
      'Menu Button'
    );
  }

  get menuPanel(): CustomControl {
    return new CustomControl(
      this.page.getByTestId('panel'),
      'Menu Panel'
    );
  }

  async searchMovie(movieTitle: string): Promise<void> {
    await this.searchBox.fill(movieTitle);
    await this.searchBox.pressKey('Enter');
    await Pages.searchResultsPage.resultSection.shouldBeVisible();
  }

  async navigateToViaMenu(destination: string): Promise<void> {
    await test.step(`Navigate to "${destination}" via menu`, async () => {
      let isMenuOpen = false;
      try {
        const ariaHidden = await this.menuPanel.getAttribute('aria-hidden');
        isMenuOpen = ariaHidden === 'false';
      } catch {
        isMenuOpen = false;
      }

      if (!isMenuOpen) {
        await this.menuButton.click();
      }

      const menuItem = this.page
        .locator('[role="menuitem"]')
        .filter({ hasText: destination })
        .first();
      await menuItem.click();
      await this.waitForLoadState('load');
    });
  }
}

