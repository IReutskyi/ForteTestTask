import type { Page } from '@playwright/test';
import { HomePage } from './HomePage';
import { SearchResultsPage } from './SearchResultsPage';
import { MovieDetailsPage } from './MovieDetailsPage';
import { Top250Page } from './Top250Page';

export class Pages {
    private static _instance: Pages;
    private readonly page: Page;

    private _home?: HomePage;
    private _search?: SearchResultsPage;
    private _details?: MovieDetailsPage;
    private _top250?: Top250Page;

    private constructor(page: Page) {
        this.page = page;
    }

    static initialize(page: Page): void {
        Pages._instance = new Pages(page);
    }

    static get instance(): Pages {
        if (!Pages._instance) {
            throw new Error('Pages not initialized. Call Pages.initialize(page) first.');
        }
        return Pages._instance;
    }

    static get homePage(): HomePage {
        const instance = Pages.instance;
        if (!instance._home) {
            instance._home = new HomePage(instance.page);
        }
        return instance._home;
    }

    static get searchResultsPage(): SearchResultsPage {
        const instance = Pages.instance;
        if (!instance._search) {
            instance._search = new SearchResultsPage(instance.page);
        }
        return instance._search;
    }

    static get movieDetailsPage(): MovieDetailsPage {
        const instance = Pages.instance;
        if (!instance._details) {
            instance._details = new MovieDetailsPage(instance.page);
        }
        return instance._details;
    }

    static get top250(): Top250Page {
        const instance = Pages.instance;
        if (!instance._top250) {
            instance._top250 = new Top250Page(instance.page);
        }
        return instance._top250;
    }
}

export const pages = Pages;

