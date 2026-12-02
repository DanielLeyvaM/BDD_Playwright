import { BasePage } from "./basePage/BasePage.class";
import { Locator, Page } from "@playwright/test";

export class LoginPage extends BasePage{

    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly eyeIcon: Locator;

    readonly loginButton: Locator;

    
    constructor(protected page: Page){
        super(page);

        this.emailInput= page.getByPlaceholder('Your email');
        this.passwordInput= page.getByPlaceholder('Your password');
        this.eyeIcon= page.locator('svg[data-icon="eye"]');

        this.loginButton= page.getByRole('button', {name: 'Login'});
    }

    async doLogin(email: string, password:string){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getErrorMessage(error: string){
        const msg= await this.page.getByText(error, {exact: true}).innerText();
        console.log(msg);
        return msg;
    }
}