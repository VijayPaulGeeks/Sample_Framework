
import { LoginPage } from "../pages/Loginpage";
import { welcomePage } from "../pages/Welcomepage";
import { homePage } from "../pages/Homepage";
import { accountPage } from "../pages/Accountpage";
import { createAccount } from "../pages/Createaccount";
import { viewAccount } from "../pages/Viewaccountpage";
import { test as baseT } from "@playwright/test";

type myFixture = {
    loginfix: LoginPage,
    welcomefix: welcomePage,
    homefix: homePage,
    accfix: accountPage,
    createaccfix: createAccount,
    viewaccfix: viewAccount
}
export const testingcreateaccount = baseT.extend<myFixture>({
    loginfix: async ({ page }, use) => {
        const lgpage = new LoginPage(page)
        await use(lgpage)
    },

    welcomefix: async ({ page }, use) => {
        const wlpage = new welcomePage(page)
        await use(wlpage)

    },
    homefix: async ({ page }, use) => {
        const hmpage = new homePage(page)
        await use(hmpage)
    },
    accfix: async ({ page }, use) => {
        const acpage = new accountPage(page)
        await use(acpage)
    },
    createaccfix: async ({ page }, use) => {
        const craccount = new createAccount(page)
        await use(craccount)
    },
    viewaccfix: async ({ page }, use) => {

        const vwaccount = new viewAccount(page)
        await use(vwaccount)
    }

})
