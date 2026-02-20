import test, { expect } from '@playwright/test';
import ExcelJS from 'exceljs';

const workbook = new ExcelJS.Workbook();

let output = { row: -1, column: -1 };

async function writeFile(searchText, replaceText, filePath) {
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Sheet1');

    readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });
}

// writeFile('Papaya','Orange','C:/Users/10847742/Downloads/exel_download.xlsx');

test('@Wwb upload/download exel validation', async ({ page }) => {
    await page.goto(
        'https://rahulshettyacademy.com/upload-download-test/index.html'
    );

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download' }).click(),
    ]);

    const filePath = 'C:/Users/10847742/Downloads/download.xlsx';
    await download.saveAs(filePath);

    await writeFile(
        'Papaya',
        'Pumkin',
        'C:/Users/10847742/Downloads/download.xlsx'
    );

    await page.locator('#fileinput').click();
    await page
        .locator('#fileinput')
        .setInputFiles('C:/Users/10847742/Downloads/download.xlsx');

    const textLocator = page.getByText('Mango');
    const desiredRow = page.getByRole('row').filter({ has: textLocator });

    await expect(desiredRow.locator('#cell-4-undefined')).toContainText('299');
});
