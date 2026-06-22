import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{
    private usernameLocator = '[data-test="username"]';
    private passwordLocator = '[data-test="password"]';
    private loginButtonLocator = '[data-test="login-button"]';
    private loginErrorMsg = '[data-test="error"]';

    async login(username: string, password: string, errorMsg?: string) {
    await this.fill(this.usernameLocator, username);
    await this.fill(this.passwordLocator, password);
    await this.click(this.loginButtonLocator);

    if (errorMsg) {
        await this.validationText(this.loginErrorMsg, errorMsg);
        console.log("✓ Invalid Login Validation Successful!");
    } else {
        console.log("✓ Login Successfully!");
    }
}
}