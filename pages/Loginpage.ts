import { Page } from "@playwright/test";
import { selectors } from "../utils/Locators";
import { WrapperClass } from "../utils/wrapper_Class";

export class LoginPage extends WrapperClass {

    constructor(page: Page) {
        super(page);
    }

    async enterCredentials(username: string, password: string) {
        await this.clearAndFill(selectors.Loginusername, username);
        await this.clearAndFill(selectors.Loginpassword, password);
    }

    async clickSubmit() {
        await this.clickElement(selectors.Submitbutton);
    }
}