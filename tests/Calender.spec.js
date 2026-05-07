const {test,expect} = require('@playwright/test');

test('Calender validation', async({page}) => {
    const month = "6"
    const date = "15";
    const year = "2027";
    const expectList = [month,date,year];

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(year).click();
    await page.locator('.react-calendar__year-view__months__month').nth(Number(month)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();

    // work
    // const calenderMonth = await page.locator('input[name="month"]').inputValue();
    // const calenderDay = await page.locator('input[name="day"]').inputValue();
    // const calenderYear = await page.locator('input[name="year"]').inputValue();
    
    // console.log(calenderMonth,calenderDay,calenderYear);

     
    // await expect(page.locator('input[name="month"]')).toHaveValue(month);
    // await expect(page.locator('input[name="day"]')).toHaveValue(date);
    // await expect(page.locator('input[name="year"]')).toHaveValue(year);

    const input = page.locator('.react-date-picker__inputGroup__input');

    for(let i=0; i<expectList.length; i++) 
    {
        const value = await input.nth(i).inputValue();
        expect(value).toEqual(expectList[i]);
    }


    // await page.pause();

})