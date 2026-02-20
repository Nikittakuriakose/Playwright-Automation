import test, { expect } from "@playwright/test";

test("Calender validation",async ({page})=>{

    const month="6";
    const date="15";
    const year="2027";
    const expectedList=[month,date,year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();

    await page.locator(".react-calendar__tile").nth(+month-1).click();
    await page.locator(`//abbr[text()='${date}']`).click();

    const inputs=page.locator(".react-date-picker__inputGroup input");

    for(let i=0;i<expectedList.length;i++){

        const value=await inputs.nth(i+1).inputValue();
        expect(value).toEqual(expectedList[i]);
    }
})