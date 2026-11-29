const {test,expect} = require("@playwright/test")

test("Handling frames", async function({page}){

    await page.goto("https://docs.oracle.com/javase/8/docs/api/")
 //   await page.locator("//a[text()='java.applet' and contains(@href,'package-frame')]").click()
   // await.page.frame('packageListFrame').locator("//a[text()='java.applet' and contains(@href,'package-frame')]").click()
    const iframe = await page.frameLocator("//frame[@name='packageListFrame']")
    await iframe.locator("//a[text()='java.applet' and contains(@href,'package-frame')]").click()

})