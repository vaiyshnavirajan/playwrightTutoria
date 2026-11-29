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
await page.locator("//a[@aria-label='Create Rule']").click()
await page.locator("//select[contains(@name,'GroupCode')]").selectOption({label:"Accessories"})
await expect(page.locator("//select[contains(@name,'SystemCode')]")).toBeTruthy()
await page.locator("//select[contains(@name,'SystemCode')]").selectOption({label:"Auxiliary Power Unit (APU)"})
await expect(page.locator("//select[contains(@name,'MaintenanceItemCode')]")).toBeTruthy()
await page.locator("//select[contains(@name,'MaintenanceItemCode')]").selectOption({label:"APU Heater Annual - Inspection"})
await page.locator("//button[text()='Create New Rule']").click()
//await page.locator("//input[contains(@name,'FCAPID')]").click()
await page.locator("//input[contains(@name,'FCAPID')]").type("80000-CC99033-0", {delay:200})
//await page.waitForSelector("")

await page.pause();
page.loca

})