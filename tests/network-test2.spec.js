import test from '@playwright/test';

test('@API security test', async ({ page }) => {
    
    const email = 'hangi@example.com';

    await page.goto('https://rahulshettyacademy.com/client');

    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill('Learning@830$3mK2');
    await page.locator("[value='Login']").click();

    await page.route(
        'https://rahulshettyacademy.com/api/ecom/product/get-product-detail/*',
        async (route) =>{
                await route.continue({
                url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=789986',
            })
        }
    );

    await page.locator("button:has-text('View')").first().click();

    await page.waitForLoadState();
    await page.pause();
});
