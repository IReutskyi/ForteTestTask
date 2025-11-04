import type { Page } from '@playwright/test';
import { test, expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { CustomControl, Link, Label } from '../controls';
import { pages } from './Pages';

export class SearchResultsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get searchHeading(): Label {
    return new Label(
      this.page.getByRole('heading', { level: 1 }),
      'Search Results Heading'
    );
  }

  get resultSection(): CustomControl {
    return new CustomControl(
      this.page.getByTestId('find-results-section-title'),
      'Search Results Section'
    );
  }

  async clickMovieBySearchRequest(searchRequest: string): Promise<void> {
    await test.step(`Click movie link containing "${searchRequest}"`, async () => {
      const searchRequestLower = searchRequest.toLowerCase();
      const movieLinks = this.resultSection.locator.getByRole('link');

      const linksCount = await movieLinks.count();
      expect(linksCount).toBeGreaterThan(0);

      let foundLink: Link | null = null;

      for (let i = 0; i < linksCount; i++) {
        const linkLocator = movieLinks.nth(i);
        const linkText = await linkLocator.textContent();
        const linkTextLower = linkText?.toLowerCase() ?? '';

        if (linkTextLower.includes(searchRequestLower)) {
          foundLink = new Link(linkLocator, `Movie link containing "${searchRequest}"`);
          break;
        }
      }

      if (!foundLink) {
        throw new Error(`No movie link found containing search request: "${searchRequest}"`);
      }

      await foundLink.click();
      await pages.movieDetailsPage.movieTitle.shouldBeVisible();
    });
  }

  async validateResultsContainsSearchRequest(searchRequest: string): Promise<void> {
    await test.step(`Validate results contain "${searchRequest}"`, async () => {
      const searchRequestLower = searchRequest.toLowerCase();

      await this.resultSection.shouldBeVisible();

      const movieLinks = this.resultSection.locator.getByRole('link');

      const linksCount = await movieLinks.count();
      expect(linksCount).toBeGreaterThan(0);

      let foundMatch = false;
      for (let i = 0; i < linksCount; i++) {
        const linkText = await movieLinks.nth(i).textContent();
        const linkTextLower = linkText?.toLowerCase() ?? '';
        if (linkTextLower.includes(searchRequestLower)) {
          foundMatch = true;
          break;
        }
      }

      expect(foundMatch).toBeTruthy();
    });
  }
}
