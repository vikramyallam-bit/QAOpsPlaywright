class LoginPage{

    constructor(page)
    {
        this.page=page;
        this.signInbuton=page.locator("[value='Login']");
        this.userName=page.locator("#userEmail");
        this.password=page.locator("#userPassword");

    }

    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }
    async validLogin(userName,password)
    {
        await this.userName.type(userName);
        await this.password.type(password);
        await this.signInbuton.click();
    }

}
module.exports={LoginPage};