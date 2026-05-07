// @ts-check
import { defineConfig, devices } from '@playwright/test';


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
const confing = ({
  testDir: './tests',
  retries: 1,
  worker: 3,
    timeout: 30 * 10000,
    expect: {
      timeout: 5000,
    },

    reporter: 'html',

  use: {
      headless: true,
      screenshot : 'on',
      trace: 'on',

  },

  projects: [

    /* Test against branded browsers. */
     {
       name: 'Microsoft Edge',
       use: { ...devices['Desktop Edge'], channel: 'msedge' },
     },
  //    {
  //     name: 'safari',
  //     use: {
  //     browserName : 'webkit',
  //     headless: true,
  //     screenshot : 'off',
  //     trace: 'on',
  //     viewport: {width:720, height:720}, => otvara prozor u zadatoj rezoluciji
  //     ...device['iphone 11'],
  //    ignoreHttpsErrprs: true,
  //    promissions:['geolocation'],
  //        },
    //  }

  ],


});

module.exports = confing;

