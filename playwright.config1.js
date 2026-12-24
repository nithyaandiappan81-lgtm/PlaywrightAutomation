// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */


const config = ({
  testDir: './tests',
  retries:1,
  workers:3,
  timeout:30*1000,
  expect:{
    timeout:5000
  },
  reporter:'html',

  projects :[

   {
name:'safari',
use: {
   
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */


browserName:'webkit',
headless : false,
screenshot :'off',
trace :'retain-on-failure',//off,on
...devices['iPhone 17 Pro Max'],

  }

   },
   {

name : 'chrome',
use: {
   
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */


browserName:'chromium',
headless : false,
screenshot :'on',
video:'retain-on-failure',
ignoreHttpsErrors:true,
permissions:['geolocation'],
trace :'on',//off,on
viewport: {width:720,height:720}

  },

   }



    
  ]

  

});
module.exports= config;