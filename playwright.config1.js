// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',

    retries: 1,

    workers: 3,

    timeout: 30 * 1000,

    expect: {
        timeout: 5000,
    },

    // expect:{
    //   timeout:5000
    // },

    reporter: 'html',

    projects: [
        {
            name: 'Safari',
            use: {
                browserName: 'webkit',
                headless: false,
                screenshot: 'off',
                trace: 'on',
                ignoreHTTPSErrors: true,
                ...devices['iPhone 11'],
            },
        },

        {
            name: 'Chrome',
            use: {
                browserName: 'chromium',
                headless: false,
                screenshot: 'on',
                trace: 'on',
                ignoreHTTPSErrors: true,
                // viewport: { width: 720, height: 720 },
                // ...devices['Galaxy S24'],
                permissions: ['geolocation'],
                video: 'retain-on-failure',
            },
        },
    ],
});
