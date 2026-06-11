import{ test, expect} from '@playwright/test'

test('all text', async({page}) =>
{
     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
     await page.locator('#userEmail').fill("anshika@gmail.com");
     await page.locator('#userPassword').fill("Iamking@000");
     await page.locator('#login').click();

     //await page.locator('.card-body b').first().waitFor();

     const AllText = await page.locator('.card-body b');
     await page.locator('.card-body b').first().waitFor();
    const allTitles = await AllText.allTextContents();
    console.log(allTitles);

    
    
    }


) 