import { test, expect } from '@playwright/test'

test.skip('Google Search', async({page})=> {

    await page.goto("https://www.google.com/");
    await page.locator('//textarea[@title="Search"]').fill("Flipkart");
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL("https://www.google.com/search?q=Flipkart&sca_esv=7d9c60e3220b4d37&source=hp&ei=Yp8VaufDEtSvseMP44-c2QY&iflsig=AFdpzrgAAAAAahWtcj-SeJLoflm3Q_9trI1gQHKX0oA2&ved=0ahUKEwjn_Ib6hteUAxXUV2wGHeMHJ2sQ4dUDCDE&uact=5&oq=Flipkart&gs_lp=Egdnd3Mtd2l6IghGbGlwa2FydDIOEC4YgAQYsQMYxwEY0QMyCBAAGIAEGMkDMggQABiABBixAzIIEAAYgAQYsQMyCBAAGIAEGLEDMggQABiABBixAzILEAAYgAQYsQMYgwEyCxAAGIAEGIoFGJIDMggQABiABBixAzIFEAAYgARI2CxQigtY4x1wAXgAkAEAmAFuoAG4BqoBAzMuNbgBA8gBAPgBAZgCCaAC4QeoAgrCAgoQABgDGI8BGOoCwgIKEC4YAxiPARjqAsICERAuGIMBGMcBGLEDGNEDGIAEwgIOEAAYgAQYigUYsQMYgwHCAhEQLhiABBixAxiDARjHARjRA8ICDhAuGIAEGIoFGLEDGIMBmAMc8QXkTlp1i4FUtZIHAzEuOKAHjjmyBwMwLji4B8QHwgcFMy04LjHIB4QBgAgB&sclient=gws-wiz&sei=bJ8Vau6AB52q4-EP7LOJkAQ");

})

test('URL Change', async({page})=> {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2")
    await page.locator('#terms').check();


    await expect(page.locator('#terms')).toBeChecked(); // To verify the checkbox is checked or not

    await page.keyboard.press('Enter');

    await expect(page).toHaveURL("https://rahulshettyacademy.com/angularpractice/shop");
    const text = await page.locator('.my-4').nth(0);
    await expect(text).toHaveText("Shop Name");

    await page.pause();
})

test.only('CGI text', async({page})=> {

    await page.goto("https://www.cgi.com/");
    // Text assertion 
    const Text = await page.locator('h2', { hasText: 'Industries' });
    await expect(Text).toHaveText("Industries");
    console.log(await Text.textContent()); 

    // Logo Assertion
    const Logo = await page.locator('#Calque_1');
    await expect(Logo).toBeVisible();

})