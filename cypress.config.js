const { defineConfig } = require("cypress");

const { addCucumberPreprocessorPlugin, }= require("@badeball/cypress-cucumber-preprocessor");
const { preprocessor, } = require("@badeball/cypress-cucumber-preprocessor/browserify");
// const browserify = require("@badeball/cypress-cucumber-preprocessor/browserify");

async function setupNodeEvents(on, config) {
  require('cypress-mochawesome-reporter/plugin')(on);

  // This is required for the preprocessor to be able to generate JSON reports after each run, and more,
  await addCucumberPreprocessorPlugin(on, config);
  on("file:preprocessor", preprocessor(config));

  // Make sure to return the config object as it might have been modified by the plugin.
  return config;
}

module.exports = defineConfig({
  defaultCommandTimeout: 7000,
  video: true,
  reporter: 'cypress-mochawesome-reporter',

  env: 
  {
    url: "https://rahulshettyacademy.com/"
  },
  retries: {
    runMode: 1
    },

  e2e: {
      setupNodeEvents,
      // specPattern: 'cypress/integration/examples/*.js'
      // specPattern: 'cypress/integration/examples/Github_Copilot_And_ChatGT_Tests/*.js'
      // specPattern: 'cypress/integration/examples/Github_Copilot_And_ChatGT_Tests/*.js'
      specPattern: 'cypress/integration/examples/Github_Copilot_demos/*.js'
      // specPattern: 'cypress/integration/examples/BDD/*.feature'
    },

    // If we want to execute all TCs available examples/*.js, then give below 
    // specPattern: 'cypress/integration/examples/*.js'
    // If we want to execute all feature files, then give below 
    // setupNodeEvents,
    // specPattern: 'cypress/integration/examples/BDD/*.feature'
  // },
});