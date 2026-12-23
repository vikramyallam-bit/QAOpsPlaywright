// @ts-check
import { devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({


         testDir:'./tests',
         timeout:40*1000,
         retries:2,
         expect:{
            timeout:5000
         },
         reporter:'html',
         projects:[
            {
              name:"Chrome" ,
               use:{

                  browserName : 'chromium' ,
                  headless:false,
                  acceptDownloads: true,
                  screenshot:'on',
                  trace:'on',
                  ...devices['Pixel 10 Pro XL'],
                  ignoreHttpsErrors:true,//sll certification error to handle  
                  Permissions:['geolocation'],
         }
            },
            {

               name:"Webkit" ,
               use:{

                  browserName : 'webkit' ,
                  headless:false,
                  acceptDownloads: true,
                  viewport:{width:720,height:720},
            }
         }
         ]
        

});
module.exports=config

