import { welcomePage } from "./Welcomepage";
import { selectors } from "../utils/Locators";

export class homePage extends welcomePage{

  async clickAccount(){
     
    await this.lppage.locator(selectors.clickaccount).click();

  }

}