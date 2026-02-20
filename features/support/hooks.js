import {
    After,
    AfterStep,
    Before,
    BeforeStep,
    Status,
} from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import PageObjectManger from '../../pageobjects/PageObjectManager.js';

Before(async function () {
    const browser = await chromium.launch({
        headless: false,
    });

    const context = await browser.newContext();
    this.page = await context.newPage();

    this.pageObjectManger = new PageObjectManger(this.page);
});

BeforeStep(function () {});

AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshots-failed.png' });
    }
});

After(function () {
    console.log('Execution completed!');
});
