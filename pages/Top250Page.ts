import type { Page } from '@playwright/test';
import { test } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { Link } from '../controls';
import { Pages } from './Pages';
import { testState } from '../utils/TestState';

export class Top250Page extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  getMovieByNumber(movieNumber: number): Link {
    const linkLocator = this.page
      .getByTestId('chart-layout-main-column')
      .locator('a:has(h3)')
      .nth(movieNumber - 1);

    return new Link(linkLocator, `Movie #${movieNumber} in Top 250 List`);
  }

  async openMovieByNumber(movieNumber: number): Promise<void> {
    await test.step(`Click on movie #${movieNumber} in Top 250 list`, async () => {
      const movieLink = this.getMovieByNumber(movieNumber);
      await movieLink.shouldBeVisible();

      const movieTitleLocator = movieLink.locator.getByRole('heading', { level: 3 });
      const movieTitle = await movieTitleLocator.textContent();

      const trimmed = movieTitle?.trim() ?? '';
      const dotIndex = trimmed.indexOf('. ');
      testState.selectedMovieTitle = dotIndex !== -1 ? trimmed.substring(dotIndex + 2) : trimmed;

      await movieLink.click();
      await this.waitForLoadState('load');
    });
  }
}
