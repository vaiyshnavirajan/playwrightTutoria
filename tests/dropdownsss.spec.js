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
//await page.locator("//select[contains(@name,'GroupCode')]").selectOption({value:"005"})
//await page.locator("//select[contains(@name,'GroupCode')]").selectOption({Index:1})
//const dropdwnvalue = await page.locator("//select[contains(@name,'GroupCode')]").textContent()
//console.log("All dropdown Value "+dropdwnvalue);
//await expect(dropdwnvalue.includes("Accessories")).toBeTruthy()

/*let dropdwnvalues = await page.locator("//select[contains(@name,'GroupCode')]/option").allTextContents()
for(let x=0;x<dropdwnvalues.length;x++){

    let value = dropdwnvalues[x]
    console.log("value is "+value);    
}*/

let dstatus = false
let dropdwnvalues = await page.locator("//select[contains(@name,'GroupCode')]/option").all()
for(let x=0;x<dropdwnvalues.length;x++){

    let value = await dropdwnvalues[x].textContent()
    console.log("value is "+value); 
    if(value.includes("Accessories")){

        dstatus=true
        break;
    }
}
await expect(dstatus).toBeTruthy()

await page.pause();


})