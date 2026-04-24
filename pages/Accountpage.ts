import { homePage } from "./Homepage";
import { selectors } from "../utils/Locators";

export class accountPage extends homePage{

    async clickCreateAccount(){
        
        await this.lppage.locator(selectors.clickcreateaccount).click();

        
      
    }
}