const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';

Given('I visit the url {string}', (url) => {
  cy.visit(url);
});

When('I type {string} in the search box', (searchTerm) => {
  cy.get('.search-keyword').type(searchTerm);
});

When('I increase the quantity of {string} to 3 if found', (productName) => {
  cy.get('.products').find('.product').each(($el) => {
    const name = $el.find('.product-name').text();
    if (name.includes(productName)) {
      cy.wrap($el).find('.increment').click().click(); // Increase quantity to 3
      cy.wrap($el).find('button').click(); // Add to cart
    }
  });
});

When('I add {string} to the cart with a quantity of 3', (item) => {
  cy.get('.products').find('.product').each(($el) => {
    const name = $el.find('.product-name').text();
    if (name.includes(item)) {
      cy.wrap($el).find('.increment').click().click(); // Increase quantity to 3
      cy.wrap($el).find('button').click(); // Add to cart
    }
  });
});

Then('I click on the cart icon to view the items', () => {
  cy.get('.cart-icon').click();
});

Then('I validate that {string} is added to the cart', (productName) => {
  cy.get('.cart-preview.active').find('.product-name').should('contain.text', productName);
});

When('I click on the "Proceed to checkout" button', () => {
  cy.get('.action-block').find('button').contains('PROCEED TO CHECKOUT').click();
});

When('I click on "Place Order"', () => {
  cy.contains('Place Order').click();
});

Then('I select {string} from the country dropdown', (country) => {
  cy.get('select').select(country);
});

Then('I check the "Agree to the terms & conditions" checkbox', () => {
  cy.get('input[type="checkbox"]').check();
});

When('I click on the "Proceed" button', () => {
  cy.contains('Proceed').click();
});

Then('I should see the text {string}', (message) => {
  cy.contains(message).should('be.visible');
});

Then('I should see the message {string}', (redirectMessage) => {
  cy.contains(redirectMessage).should('be.visible');
});
