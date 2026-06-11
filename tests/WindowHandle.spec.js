import {test, expect} from '@playwright/test';

test('login', async({page})=>
    {

    await page.goto("https://www.amazon.in/");
    let link = await page.locator('(//div[@data-id="BaseTile"])[2]');

    const [NewPage] = await Promise.all([
        page.context().waitForEvent('page'),
        link.click()

    ])

    await NewPage.waitForLoadState();

    let ProductTitle = await NewPage.locator("//span[@id='productTitle']").textContent();
    console.log(ProductTitle);

    })