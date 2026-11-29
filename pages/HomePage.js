const{expect}=require("@playwright/test")
class HomePage
{
    constructor(page)
    {
        this.page=page;
        this.menu="//img[@alt='menu']";
        this.signoutBtn="//button[text()='Sign out']";
        this.cartBtn="//button[@class='cartBtn']";

    }


    async logoutFromApplication()
    {
        await this.page.click(this.menu);
        await this.page.click(this.signoutBtn);
    }

    async verifyHomePage()
    {
        await expect(this.page.locator(this.cartBtn)).toBeVisible();

    }

}

module.exports=HomePage;