const{test,expect}=require("@playwright/test")
const testdata = JSON.parse(JSON.stringify(require("../testdata.json")))

test("take data from jsonfile", async function({page}){

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.locator("//input[@type='email']").fill(testdata.username)
    await page.locator("//input[@type='password']").fill(testdata.password)

    await page.pause()



})