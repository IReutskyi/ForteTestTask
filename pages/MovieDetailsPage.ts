import type { Page } from '@playwright/test';
import { test, expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { Label, Link } from '../controls';

export class MovieDetailsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get movieTitle(): Label {
    return new Label(
      this.page.getByTestId('hero__pageTitle'),
      'Movie Title'
    );
  }

  get rating(): Label {
    return new Label(this.page.getByTestId('hero-rating-bar__aggregate-rating__score').first(),
      'Movie Rating');
  }

  get releaseYear(): Link {
    return new Link(
      this.page.getByTestId('hero-parent').locator('a[href*="releaseinfo"]').first(),
      'Release Year'
    );
  }

  async getMovieTitle(): Promise<string> {
    return await test.step('Get movie title', async () => {
      return this.movieTitle.getText();
    });
  }

  async shouldHaveMovieTitle(expectedTitle: string): Promise<void> {
    await test.step(`Assert movie title equals "${expectedTitle}"`, async () => {
      await this.movieTitle.shouldHaveText(expectedTitle);
    });
  }

  async validateRatingIsDisplayed(): Promise<void> {
    await test.step('Validate movie rating is displayed', async () => {
      await this.rating.shouldBeVisible();
      const ratingSpan = this.rating.locator.locator('span').first();
      const ratingText = await ratingSpan.textContent();
      expect(ratingText).toBeTruthy();
      expect(ratingText?.trim()).not.toBe('');
    });
  }

  async validateReleaseYearIsDisplayed(): Promise<void> {
    await test.step('Validate release year is displayed', async () => {
      await this.releaseYear.shouldBeVisible();
      const releaseYearText = await this.releaseYear.getLinkText();
      expect(releaseYearText).toBeTruthy();
      expect(releaseYearText?.trim()).not.toBe('');
    });
  }

  async validateMovieTitleMatchesSelected(selectedTitle: string): Promise<void> {
    await test.step(`Validate movie title matches selected title "${selectedTitle}"`, async () => {
      const actualTitle = await this.getMovieTitle();
      const selectedTitleLower = selectedTitle.toLowerCase().trim();
      const actualTitleLower = actualTitle.toLowerCase().trim();

      expect(actualTitleLower).toContain(selectedTitleLower);
    });
  }
}
