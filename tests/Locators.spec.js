import { test, expect} from '@playwright/test'

test('Login', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.getByLabel('Username'),fill("rahulshettyacademy");
    await page.getByLabel('Password').fill("Learning@830$3mK2");
    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();
    await page.getByRole('button', { name: 'Sign in' }).click();
})


//npx playwright show-trace trace.zip