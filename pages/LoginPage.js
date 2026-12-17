class LoginPage
{
    constructor(page)
    {
        this.page = page;
        this.username= page.locator("//input[@type='email']");
        this.password= page.locator("//input[@type='password']");
        this.loginbtn=page.locator("//button[@type='submit']");
    
    }

    async loginToApplication(usrname,pwd){
       
        await this.username.fill(usrname);
        await this.password.fill(pwd)
        await this.loginbtn.click();
    }

}

module.exports = LoginPage;