const {test,expect} = require("@playwright/test")

test("Handling frames", async function({browser}){

    const contxt =await browser.newContext()
    const page = await contxt.newPage()

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newPage] = await Promise.all
(
        [

             contxt.waitForEvent("page"),
            page.locator("(//a[contains(@href,'facebook')])[1]").click()



        ]


);

   await newPage.locator("//input[@name='email' and @type='text']").fill("vaiyshnavi")
   await newPage.close()
   S
    
    await newPage.pause()
    
    /*const contxt = browser.newContext()
    const pagee = (await contxt).newPage();
    (await pagee).goto("https://freelance-learn-automation.vercel.app/login")
    (await pagee).locator("//a[contains(@href,'facebook')][1]").click() */



})