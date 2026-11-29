const {test,expect} = require("@playwright/test")

test("Login to Application", async function({page}){

await page.goto("https://miretest.navistar.com/prweb/PRAuth/MIRE")

await page.locator("//input[@name='loginfmt']").fill("dyywr07@navistar.com")
await page.locator("//input[@type='submit']").click()
let password = "(8n21M#pU-a\\6A#vOdE-"
await page.locator("//input[@name='passwd']").fill(password)
await page.locator("//input[@type='submit']").click();
await page.locator("//input[@type='submit']").click();
await expect(page.locator("//a[@aria-label='Create Rule']")).toBeTruthy();
await page.locator("//a[@aria-label='Create Rule']").hover()
await page.locator("//a[@aria-label='Create Rule']").click()


await page.pause();
page.loca

})