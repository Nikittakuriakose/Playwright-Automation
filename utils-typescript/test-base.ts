import { test as baseTest } from '@playwright/test';

interface TestDataForOrder {
    email: string;
    password: string;
    productName: string;
}

export const customTest = baseTest.extend<{
    testDataForOrder: TestDataForOrder;
}>({
    testDataForOrder: {
        email: 'hangi@example.com',
        password: 'Learning@830$3mK2',
        productName: 'ZARA COAT 3',
    },
});
