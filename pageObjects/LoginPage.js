class Loginpage {
    constructor(page) {
        this.page = page;
        this.signInbutton = page.locator("[type='submit']");
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
    }

    async goto() {
        await this.page.goto(
            "https://rahulshettyacademy.com/client/#/auth/login"
        );
    }

    async validLogin(username, password) {
        if (typeof username !== "string" || typeof password !== "string") {
            throw new Error("Username and password must be strings");
        }

        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
    }
}

module.exports = { Loginpage };