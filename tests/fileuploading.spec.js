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
await page.locator("//a[@aria-label='Simulation']").click();
await expect(page.locator("//a[@aria-label='Simulation']")).toBeTruthy();
await page.locator("//span[text()='Manage Vehicle Group']").click();
await expect(page.locator("//button[contains(@name,'ManageVehicleProfiles')]")).toBeTruthy();
await page.locator("//button[contains(@name,'ManageVehicleProfiles')]").click();
await expect(page.locator("//button[contains(@data-click,'FileUpload')]")).toBeTruthy();
await page.locator("//button[contains(@data-click,'FileUpload')]").click();
await page.locator("//input[@type='file']").setInputFiles("/Users/karth/Downloads/PegaPostLaunch.xlsx");
await page.locator("//button[@id='ModalButtonSubmit']").click();


await page.pause();
page.loca

})