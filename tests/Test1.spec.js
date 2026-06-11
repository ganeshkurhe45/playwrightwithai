import { test, expect } from '@playwright/test'

test('login', async({page})=> 
{
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill("Ganesh");
    await page.locator('#password').fill("233381");
    await page.pause();
    await page.locator('#login-button').click ;


}

)