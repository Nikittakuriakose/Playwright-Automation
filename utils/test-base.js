import base from '@playwright/test';

export const test=base.test.extend({
    testDataForOrder: {
        email: 'hangi@example.com',
        password: 'Learning@830$3mK2',
        productName: 'ZARA COAT 3',
    },
});
