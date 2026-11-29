class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.username="//input[@type='email']";
        this.password="//input[@type='password']";
        this.loginbtn="//button[@type='submit']";
    
    }

    async loginToApplication(usrname,pwd){
       
        await this.page.fill(this.username,usrname)
        await this.page.fill(this.password,pwd)
        await this.page.click(this.loginbtn)

    }

}

module.exports = LoginPage;