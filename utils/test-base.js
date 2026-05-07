const base = require('@playwright/test');

exports.costumtest = base.test.extend({
    testDataForOrder : {
        username : "denisdvoracko@gmail.com",
        password : "Nikolina1607",
        productName : "ZARA COAT 3",
        creditCardNumber : "1993 1992 2022 2000",
        cvv : "167",
        day : "25",
        month : "10"
    }
})
