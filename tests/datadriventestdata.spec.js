const {test,expect} = require("@playwright/test")
const testdata = JSON.parse(JSON.stringify(require("../testdata.json")))

test.describe("pass multiple data", function(){

for (const x of testdata)
{
    test.describe(`login with different users - ${x.id}`, function()
    {
        test("validate login",async function({page}){

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.locator("//input[@type='email']").fill(x.username)
    await page.locator("//input[@type='password']").fill(x.password)

    await page.pause()

        })
    })
}



})
