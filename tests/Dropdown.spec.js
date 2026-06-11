import { test, expect} from '@playwright/test'

test.only('Dropdwon', async({page})=>
{

    // This is static dropdown
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2");

    const Options = await page.locator('select.form-control');
    await Options.selectOption("consult");

    await page.pause();

}
)


test('button', async({page})=>
{
  
    // Raduo button selection
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2");

    await page.locator('#usertype').nth(1).click();
    await page.locator('#okayBtn').click();
    await page.pause();

}
)

test('L2 Page', async({browser})=>
{
    const Context = await browser.newContext();
    const page = await Context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const DocLink =await page.locator(".blinkingText").nth(0);

    const [L2page] = await Promise.all([

     page.waitForEvent('popup'),
     DocLink.click(),
    ]);
    
    await L2page.waitForLoadState();
    console.log(await L2page.locator(".red").textContent());
   
})