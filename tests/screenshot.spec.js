import test, { expect } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

test('@Web Screenshots and visual comparison', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page.locator('#displayed-text')).toBeVisible();

    await page
        .locator('#displayed-text')
        .screenshot({ path: 'screenshot2.png' });

    await page.locator('#hide-textbox').click();
    await page.screenshot({ path: 'screenshot.png' });
    await expect(page.locator('#displayed-text')).toBeHidden();
});

test('@Web visual test', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
});
