import { test, expect } from '../fixtures/test';
import { Pages } from '../pages/Pages';
import { testState } from '../utils/TestState';

test.beforeEach(async ({ page }) => {
  await Pages.homePage.goto();
});

test.describe('IMDb Movie Search', () => {
  test('should search for a movie and validate title matches', async ({ page }) => {
    await Pages.homePage.header.searchMovie('Inception');

    await Pages.searchResultsPage.validateResultsContainsSearchRequest('Inception');

    await Pages.searchResultsPage.clickMovieBySearchRequest('Inception');

    const movieTitle = await Pages.movieDetailsPage.getMovieTitle();
    expect(movieTitle.toLowerCase()).toContain('inception');
  });
});

test.describe('IMDb Top 250 Movies', () => {
  test('should navigate to Top 250 and validate first movie details', async ({ page }) => {
    await Pages.homePage.header.navigateToViaMenu('Top 250 movies');

    await Pages.top250.openMovieByNumber(1);

    await Pages.movieDetailsPage.validateMovieTitleMatchesSelected(testState.selectedMovieTitle!);
    await Pages.movieDetailsPage.validateRatingIsDisplayed();
    await Pages.movieDetailsPage.validateReleaseYearIsDisplayed();
  });
});