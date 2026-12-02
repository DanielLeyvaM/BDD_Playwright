import { Locator, Page } from "@playwright/test";

export class NavbarComponent{

    readonly logo: Locator;
    
    readonly homeLink: Locator;
    readonly categoryButton: Locator;
    readonly contactLink: Locator;
    readonly signInLink: Locator;
    readonly cartLink: Locator;

    readonly languageButton: Locator;
    

    constructor(private page: Page){
        this.logo= page.locator('svg[id="Layer_1"]');

        this.homeLink= page.getByRole('link', {name:'Home'});
        this.categoryButton= page.getByRole('button', {name:'Categories'});
        this.contactLink= page.getByRole('link', {name:'Contact'});
        this.signInLink= page.getByRole('button', {name:'Sign in'});
        this.cartLink= page.locator('svg[data-icon="cart-shopping"]');

        this.languageButton= page.getByRole('button', {name:'Select Language'});
    }


    //--------------------------- METHODS ------------------------------------
    async clickLogo(){
        await this.logo.click();
    }


    async clickHomeLink(){
        await this.homeLink.click();
    }
    
    async changeCategoryTo(category: string){
        await this.categoryButton.click();
        await this.categoryButton.getByRole('link', {name: category, exact: true}).click();
    }
    
    async clickContactLink(){
        await this.cartLink.click();
    }

    async clickSignInLink(){
        await this.signInLink.click();
    }
    
    async clickCartLink(){
        await this.cartLink.click();
    }

    
    async changeLanguageTo(language:string){
        await this.languageButton.click();
        await this.languageButton.getByRole('menuitem', {name: language, exact: true}).click();
    }

    async getUsername(user: string){
        const username= this.page.getByRole('button', {name: user});
        console.log(username);
        return username;
    }
    
}