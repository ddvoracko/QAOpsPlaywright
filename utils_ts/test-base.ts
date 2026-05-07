import {test as baseTest} from '@playwright/test';

type TestData = {
    username: string;
    password: string;
    productName: string;
    creditCardNumber: string;
    cvv: string;
    day: string;
    month: string;
};

type MyFixture = {
    testDataForOrder: TestData;
};

export const custumtest = baseTest.extend<MyFixture>({
    testDataForOrder : {
        username : "denisdvoracko@gmail.com",
        password : "Nikolina1607",
        productName : "ZARA COAT 3",
        creditCardNumber : "1993 1992 2022 2000",
        cvv : "167",
        day : "25",
        month : "10"
    }
});
