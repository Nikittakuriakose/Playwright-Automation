import test, { expect } from '@playwright/test';

let webContext;

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const email = 'hangi@example.com';

    await page.goto('https://rahulshettyacademy.com/client');

    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Learning@830$3mK2');
    await page.locator("[value='Login']").click();
    await page.locator('.card-body b').first().waitFor();

    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
});

test('@API Add to cart', async () => {
    const page = await webContext.newPage();

    const products = page.locator('.card-body');
    const productName = 'ZARA COAT 3';
    const email = 'hangi@example.com';

    await page.goto('https://rahulshettyacademy.com/client');

    const count = await products.count();
    for (let i = 0; i < count; i++) {
        if (
            (await products.nth(i).locator('b').textContent()) === productName
        ) {
            await products.nth(i).locator('text=Add To Cart').click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div[class='cart'] li").first().waitFor();

    const isPresent = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(isPresent).toBeTruthy();

    await page.locator("button[type='button']").nth(1).click();
    await page
        .locator("[placeholder='Select Country']")
        .pressSequentially('ind', { delay: 150 });

    const dropdown = page.locator('.ta-results');
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator('button').count();

    for (let i = 0; i < optionsCount; i++) {
        const text = await dropdown.locator('button').nth(i).textContent();

        if (text.trim() === 'India') {
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);

    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toContainText(' Thankyou for');

    // await page.pause();
    const orders = page.locator('.em-spacer-1 .ng-star-inserted');
    await expect(orders).toHaveCount(1);
    const orderCount = await orders.count();
    let id;

    for (let i = 0; i < orderCount; i++) {
        id = await orders.textContent();
        id = id.replaceAll('|', '');
        id = id.trim();
        console.log(id);
    }

    await page.locator("li [routerlink*='/myorders']").click();

    const rows = page.locator('tbody .ng-star-inserted');
    await rows.last().waitFor();
    const idCount = await rows.count();
    console.log(idCount);

    for (let i = 0; i < idCount; i++) {
        if ((await rows.locator('th').nth(i).textContent()) === id) {
            await rows.locator('button').first().click();
            break;
        }
    }

    const text = await page.locator('small + div').textContent();

    expect(text.includes(id)).toBeTruthy();
});

test('Add to cart 2', async () => {
    const page = await webContext.newPage();

    const products = page.locator('.card-body');
    const productName = 'ZARA COAT 3';
    const email = 'hangi@example.com';

    await page.goto('https://rahulshettyacademy.com/client');

    const count = await products.count();
    for (let i = 0; i < count; i++) {
        if (
            (await products.nth(i).locator('b').textContent()) === productName
        ) {
            await products.nth(i).locator('text=Add To Cart').click();
            break;
        }
    }
});
