const base = require('@playwright/test');

exports.customtest= base.test.extend(

    {

        testDataForOrder:{

            username:"gopi.guntupalli18@gmail.com",
            password:"Gopi@659",
            productName:"ZARA COAT 3"
        }
    }
)