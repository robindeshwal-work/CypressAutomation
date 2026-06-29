const { defineConfig } = require("cypress");

// const preprocessor = require("@badeball/cypress-cucumber-preprocessor");
// const browserify = require("@badeball/cypress-cucumber-preprocessor/browserify");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  preprocessor,
} = require("@badeball/cypress-cucumber-preprocessor/browserify");

async function setupNodeEvents(on, config) {
  // This is required for the preprocessor to be able to generate JSON reports after each run, and more,
  await addCucumberPreprocessorPlugin(on, config);

  on("file:preprocessor", preprocessor(config));
  // on("file:preprocessor", browserify.default(config));

  // Make sure to return the config object as it might have been modified by the plugin.
  return config;
}


/* comment this code for now
const preprocessor = require("@badeball/cypress-cucumber-preprocessor");
const browserify = require("@badeball/cypress-cucumber-preprocessor/browserify");

async function setupNodeEvents(on, config) {
  // This is required for the preprocessor to be able to generate JSON reports after each run, and more,
  await addCucumberPreprocessorPlugin(on, config);

  // on("file:preprocessor", preprocessor(config));
  on("file:preprocessor", browserify.default(config));

  // Make sure to return the config object as it might have been modified by the plugin.
  return config;
}
*/  //comment this code for now

module.exports = defineConfig({
  defaultCommandTimeout: 7000,
  video: true,
  reporter: 'cypress-mochawesome-reporter',

  env: 
  {
    url: "https://rahulshettyacademy.com/"
  },
  retries: {
    runMode: 2
    },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
      // setupNodeEvents
    },

    // If we want to execute all TCs available examples/*.js, then give below 
    // specPattern: 'cypress/integration/examples/*.js'
    // If we want to execute all feature files, then give below 
    // setupNodeEvents,
    specPattern: 'cypress/integration/examples/BDD/*.feature'
  },
});
