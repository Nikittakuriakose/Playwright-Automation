// @ts-check
import { test, expect } from '@playwright/test';

test('@Web verify title',async ({page})=>{

  const userName= page.locator("#username");
  const signIn=page.locator("#signInBtn");
  const cardTitles=page.locator(".card-body a");
  
  await page.goto ("https://rahulshettyacademy.com/loginpagePractise/");

  await userName.fill("rahulshetty");
  await page.locator("[type='password']").fill("Learning@830$3mK2");
  await signIn.click();

  await expect(page.locator("[style*='block']")).toContainText('Incorrect');

  await userName.fill("rahulshettyacademy");
  await signIn.click();

  console.log(await cardTitles.first().textContent());

  const arr=await cardTitles.allTextContents();

  for(const title of arr){

    console.log(title);
  }

})

test('UI Controls',async ({page})=>{

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  const userName= page.locator("#username");
  const signIn=page.locator("#signInBtn");
  const dropdown=page.locator("select.form-control");
  const documentLink=page.locator("[href*='documents-request']");

  await dropdown.selectOption("consult");
  await page.locator(".radiotextsty").last().click();
  await page.locator("#okayBtn").click();

  await expect(page.locator(".radiotextsty").last()).toBeChecked();

  await expect(documentLink).toHaveAttribute("class","blinkingText");

})

test('Child window', async({browser})=>{

  const context=await browser.newContext();
  const page=await context.newPage();
  const userName= page.locator("#username");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  const documentLink=page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
  ]);

  const text=await newPage.locator(".red").textContent();
  const[,emailText]=text?.split("@") ?? [];

  const[email]=emailText.split(" ")

  await page.locator("#username").fill(email);
  console.log(await page.locator("#username").inputValue());
})
