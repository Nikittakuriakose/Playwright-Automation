import test, { expect } from "@playwright/test";

test("@Web PopUps validation", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    page.on("dialog", (dialog) => dialog.dismiss());
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();

    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li [href='lifetime-access']:visible").click();
    const text=await framePage.locator(".text h2").textContent();
    console.log(text.split(" ")[1]);
});
