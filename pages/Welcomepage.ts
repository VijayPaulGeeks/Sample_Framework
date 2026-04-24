import { LoginPage } from "./Loginpage";
import { selectors } from "../utils/Locators";


export class welcomePage extends LoginPage{

    async clickCRM(){

        await this.lppage.locator(selectors.clickCRM).click()
    }


}