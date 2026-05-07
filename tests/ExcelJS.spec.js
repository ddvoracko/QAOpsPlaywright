const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');

async function ExcelTest(searchText, recplaText, change, filePath) {
    

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath)
    const workSheet1 = workbook.getWorksheet('Sheet1');

    const output = await readExcel(workSheet1,searchText, change);

    const cell = workSheet1.getCell(output.row, output.colum + change.colChange);
    cell.value = recplaText;
    await workbook.xlsx.writeFile(filePath);
};

async function readExcel(workSheet1,searchText) {
    let output = {row:-1, colum:-1}   
    
    workSheet1.eachRow((row,rowNumber) => {
        row.eachCell((cell, colNumber) => {

            if(cell.value === searchText) {
                output.row = rowNumber;
                output.colum = colNumber;
            }
        });
    });
    return output;
};

test('Upload download excel validation', async({page}) => {
    const textSearch = 'Mango';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button',{name:'Download'}).click();
    await downloadPromise;
    ExcelTest(textSearch,'350',{rowChange:0,colChange:2},"C:/Users/dvora/Downloads/download.xlsx");
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles('C:/Users/dvora/Downloads/download.xlsx');
    const desireRow = await page.getByRole('row').filter({hasText: textSearch});
    await expect(desireRow.locator('#cell-4-undefined')).toContainText('350');
});