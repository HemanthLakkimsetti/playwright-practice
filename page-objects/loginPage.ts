import { Page, test, expect } from '@playwright/test';


export class LoginPage{
    private readonly page: Page;

    constructor(page:Page){
        this.page = page
    }
    
    async login(email:string,  pwd:string){
        await this.page.locator('#user-name').fill(email);
        await this.page.locator('#password').fill(pwd);
        await this.page.getByRole('button', {name: "Login"}).click();
   }

}