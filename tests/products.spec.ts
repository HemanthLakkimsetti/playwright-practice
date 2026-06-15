import{test, expect} from "@playwright/test"
import { PageManager } from "../page-objects/pageManager";

test.beforeEach('Login', async({page})=>{
  await page.goto('https://www.saucedemo.com/');
  const title = await page.title()
  await expect(title).toContain('Swag')
  const pm = new PageManager(page);
  await pm.login().login('standard_user', 'secret_sauce')
})

//new test
test("Add products", async({page})=>{
    const pageTitle = await page.locator('.title').textContent()
   await expect(pageTitle).toEqual('Products')
   const pm = new PageManager(page)
   pm.products().addProduct('Sauce Labs Backpack')
   const badge = await page.locator('.shopping_cart_badge').textContent()
   await expect(badge).toBe('1')
   console.log("Hello world")
        
})