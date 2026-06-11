import { test, expect } from '@playwright/test'

test.skip('Footer Print', async({page})=>{

    await page.goto("https://www.cgi.com/");
    await page.waitForSelector('nav[aria-label="Resource center"]');

    const resourceLinks = page.locator('nav[aria-label="Resource center"] a');

    const texts = await resourceLinks.allTextContents();

    console.log(texts);


})

test('Footer Amazon', async({page})=>{

    await page.goto("https://www.amazon.in/");
    const links = page.locator("//div[contains(text(),'Make Money with Us')]/following-sibling::ul//a");

    await links.first().waitFor();

    const count = await links.count();

    console.log("Total Links:", count);

    for (let i = 0; i < count; i++) {

     const text = await links.nth(i).innerText();

     console.log(text);
    }

})

