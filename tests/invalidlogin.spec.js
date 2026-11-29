const {test,expect} = require("@playwright/test")

test("Validate Inlvalid Login",async function({page}){

    await page.goto("https://miretest.navistar.com/prweb/PRAuth/MIRE")
    await (page.locator("//input[@name='loginfmt']")).fill("dyywr07@navistar.com")
    await (page.locator("//input[@type='submit']")).click()
    await (page.locator("//input[@name='passwd']")).fill("star")
    await page.locator("//input[@type='submit']").click();
    const errorMessage = await (page.locator("//div[@id='passwordError']")).textContent()
    console.log("Error message is "+errorMessage)
    expect(errorMessage.includes("password is incorrect")).toBeTruthy()
    expect(errorMessage==="Your account or password is incorrect. If you don't remember your password, reset it").toBeTruthy()


    await page.pause()



})