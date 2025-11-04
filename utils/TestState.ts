export class TestState {
    private static _instance: TestState;
    private _selectedMovieTitle: string | null = null;

    private constructor() { }

    static get instance(): TestState {
        if (!TestState._instance) {
            TestState._instance = new TestState();
        }
        return TestState._instance;
    }

    get selectedMovieTitle(): string | null {
        return this._selectedMovieTitle;
    }

    set selectedMovieTitle(title: string | null) {
        this._selectedMovieTitle = title;
    }

    clear(): void {
        this._selectedMovieTitle = null;
    }
}

export const testState = TestState.instance;

