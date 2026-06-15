import { test, expect } from '@playwright/test';
import{PageManager} from '../page-objects/pageManager'
// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

test('first test', async({page})=>{
  await page.goto('https://www.saucedemo.com/');
  const title = await page.title()
  await expect(title).toContain('Swag')
  const pm = new PageManager(page);
  await pm.login().login('standard_user', 'secret_sauce')
})

