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
export default defineConfig ({
  testDir: './tests',
  workers: 1,
    timeout: 30 * 10000,
    expect: {
      timeout: 5000,
    },

    reporter: 'html',

  use: {
      headless: false,
      screenshot : 'on',
      trace: 'on',

  },

  
  projects: [
 

    /* Test against branded browsers. */
     {
       name: 'Microsoft Edge',
       use: { ...devices['Desktop Edge'], channel: 'msedge' },
     },

  ],


});



