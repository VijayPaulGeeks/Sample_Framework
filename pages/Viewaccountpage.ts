import { expect, Page } from "@playwright/test";
import { createAccount } from "./Createaccount";
import {faker} from "@faker-js/faker";

export class viewAccount {

    constructor(private lppage: Page) {}

    async verifyAccountName(expectedName: string) {

        const accountNameLocator = this.lppage.locator("(//td[normalize-space()='Account Name']/following-sibling::td/span)[1]");
        await expect(accountNameLocator).toHaveText(new RegExp(`^${expectedName}`));
    }
}