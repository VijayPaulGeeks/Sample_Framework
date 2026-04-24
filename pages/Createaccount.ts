import { accountPage } from "./Accountpage";
import {faker} from "@faker-js/faker";
import{selectors} from "../utils/Locators"
export class createAccount extends accountPage {
   
    protected accname!: string;
    async enterMandatorydetails() {

        this.accname= faker.company.buzzNoun();
        //await this.lppage.locator(`#accountName`).fill("Vj2_TestAcc");
        await this.lppage.locator(selectors.fillaccountname).fill(this.accname);
        await this.lppage.selectOption(`#currencyUomId`, { label: "INR - Indian Rupee" });
        await this.lppage.selectOption(`(//select[@class='inputBox'])[2]`, { value: "IND_ETAILER" });
        await this.lppage.selectOption(`(//select[@class='inputBox'])[3]`, { value: "OWN_SCORP" });
        await this.lppage.locator(selectors.fillsic).fill("SIC123456");
        await this.lppage.locator(selectors.fillphonenumber).fill("9883211111111");
        await this.lppage.locator(selectors.fillemail).fill("testvjtest@test.com")

        return this.accname

    }

    async clickCreatAccount() {
        
        await this.lppage.locator(selectors.clicksubmit).click();

    }
    
}