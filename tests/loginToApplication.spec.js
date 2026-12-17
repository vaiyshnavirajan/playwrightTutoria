const{test,expect}=require("@playwright/test")
const testdata = JSON.parse(JSON.stringify(require("../testdata1.json")))
const LoginPage = require("../pages/LoginPage")
const HomePage = require("../pages/HomePage")

test("Login to Application", async function({page})
{
     //await page.goto("https://freelance-learn-automation.vercel.app/login");
     await page.goto("/login");
     const loginpage=new LoginPage(page);
     await loginpage.loginToApplication(testdata.username,testdata.password);
   //  const homepage=new HomePage(page);
    // await homepage.verifyHomePage();
    // await homepage.logoutFromApplication();
     await page.pause();
})