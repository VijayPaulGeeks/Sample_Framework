import { Page } from "@playwright/test";

export abstract class WrapperClass {

    protected lppage: Page;

    constructor(page: Page) {
        this.lppage = page;
    }

    async startApp(url: string) {
        await this.lppage.goto(url);
    }

    async clearAndFill(locator: string, value: string) {
        const element = this.lppage.locator(locator);
        await element.clear();
        await element.fill(value);
    }

    async clickElement(locator: string) {
        await this.lppage.locator(locator).click();
    }
}