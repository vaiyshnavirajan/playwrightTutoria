const {test,expect}=require("@playwright/test")

//test.use({viewport:{width:1200,height:500}})
test("validate window maximize",async function({page}){

await page.goto("https://miretest.navistar.com/prweb/PRAuth/MIRE")

console.log(await page.viewportSize().width)
console.log(await page.viewportSize().height)


await page.locator("//input[@name='loginfmt']").fill("dyywr07@navistar.com")
await page.locator("//input[@type='submit']").click()
let password = "(8n21M#pU-a\\6A#vOdE-"
await page.locator("//input[@name='passwd']").fill(password)
await page.locator("//input[@type='submit']").click();
await page.locator("//input[@type='submit']").click();
await expect(page.locator("//a[@aria-label='Create Rule']")).toBeTruthy();

await page.pause()

})