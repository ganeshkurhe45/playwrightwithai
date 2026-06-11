import{test, expect} from '@playwright/test'

test('Assertion', async({page})=>
{
    await page.goto("https://www.amazon.in/");
    await page.locator("//a[contains(text(), 'About Amazon')]").click();
    //await expect(page).toHaveURL("https://www.aboutamazon.in/?utm_source=gateway&utm_medium=footer)");
    await expect(page.locator("//div[@class='hub-ft-card__content']")).toContainText("Amazon Music Unlimited launches in India");
    const text = await page.locator("//div[@class='hub-ft-card__content']").textContent();
    console.log(text);
    
})