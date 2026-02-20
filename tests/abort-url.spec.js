import test from '@playwright/test';

test('Block url', async ({ page }) => {
    await page.route('**/*.{jpg,png,jpeg}', (route) => route.abort());

    await page.goto('https://sell.amazon.in/');

    page.on('request', (request) => console.log(request.url()));

    page.on('response', (response) => {
        console.log(response.url());
        console.log(response.status());
    });
});
