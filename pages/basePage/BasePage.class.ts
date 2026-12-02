import { Page } from "@playwright/test";
import { NavbarComponent } from "./NavbarComponent.class";

export class BasePage {
    
    readonly navbar: NavbarComponent;

    constructor(protected page: Page){
        this.navbar= new NavbarComponent(page);
    };

}