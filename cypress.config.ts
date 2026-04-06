import { defineConfig } from 'cypress';
import * as dotenv from 'dotenv';
import { allureCypress } from 'allure-cypress/reporter'

dotenv.config();

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASEQA,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    setupNodeEvents(on, config) {
      config.env.USERTEST = process.env.USERTEST
      config.env.PASSTEST = process.env.PASSTEST
      config.env.BASE_URL = process.env.BASEQA

      allureCypress(on, config, {
        resultsDir: 'allure-results',
      })
      return config;
    }
  },
  video: true,
  screenshotOnRunFailure: true
});