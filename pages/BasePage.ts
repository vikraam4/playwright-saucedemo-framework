import { expect, Page } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async click(locator: string) {
        await this.page.locator(locator).click();
        console.log(`✓ Clicked Successfully!`);
    }

    async fill(locator: string, value: string) {
        await this.page.locator(locator).fill(value);
    }

    async navigate(url: string) {
        await this.page.goto(url);
        console.log(`✓ Navigation Successfully!`);
    }

    async validationText(locator: string, expectedText: string) {
        await expect(this.page.locator(locator)).toContainText(expectedText);
    }
}
