import { test, expect} from '@playwright/test'

test('Login', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2")
    await page.locator('#terms').check();


    await expect(page.locator('#terms')).toBeChecked(); // To verify the checkbox is checked or not

    await page.locator('#signInBtn').click();
   const Cardtitles = page.locator(".card-body a");

   /* console.log(await page.locator(".card-body a").nth(0).textContent());
    console.log(await page.locator(".card-body a").nth(1).textContent());
    console.log(await page.locator(".card-body a").nth(2).textContent());
    console.log(await page.locator(".card-body a").nth(3).textContent());*/

   // await expect(page.locator(".card-body a").nth(0)).toHaveText("iphone X");

   // To get all the text in one go we can use below code
   // const Cardtitles = page.locator(".card-body a");
    await Cardtitles.first().waitFor();  
    // Wait for the first element to be visible before getting all text contents other it will return empty array
    const allTitles = await Cardtitles.allTextContents();
    console.log(allTitles);

})





