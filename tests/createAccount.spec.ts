import { testingcreateaccount } from "../utils/custom_Fixture";
import dotenv from "dotenv"
import jsonfile from "../Data/demologin.json"
dotenv.config({ path: "Data/qa.env" })

testingcreateaccount(`testing create Acccount`, async ({ loginfix, welcomefix, homefix, accfix, createaccfix, viewaccfix }) => {

    await loginfix.startApp(process.env.BaseUrl as string);
    await loginfix.enterCredentials(jsonfile[1].Username, jsonfile[1].Password);
    await loginfix.clickSubmit();
    await welcomefix.clickCRM();
    await homefix.clickAccount();
    await accfix.clickCreateAccount();
    const accname = await createaccfix.enterMandatorydetails();
    await createaccfix.clickCreatAccount();
    await viewaccfix.verifyAccountName(accname);
})