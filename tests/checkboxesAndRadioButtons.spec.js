const {test,expect} = require("@playwright/test")

test("checkboxesandradio", async function({page}){

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.locator("//a[text()='New user? Signup']").click()

    await page.waitForLoadState("networkidle")
    let checkboxess = await page.locator("//input[@type='checkbox']").all()

    for(let i=0;i<checkboxess.length;i++)
    {
        await checkboxess[i].check()
    }

    await page.pause()


})