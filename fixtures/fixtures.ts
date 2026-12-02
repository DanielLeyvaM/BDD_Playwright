import { test as base } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage.class';

type MyPages = {
  //Custom Object type
  loginPage: LoginPage;
};


export const test = base.extend <MyPages> ({ 
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

});