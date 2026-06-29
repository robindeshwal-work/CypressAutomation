/// <reference types="cypress" />

describe('Amazon Search and Add to Cart Test', () => {

    beforeEach(() => {
      cy.visit('https://www.amazon.com'); // Navigate to Amazon homepage
    });
  
    // it('Verify the search bar is visible and functional', () => {
    //   cy.get('#twotabsearchtextbox').should('be.visible'); // Check if the search bar is visible
    // });
  
    it('Search for a product and verify relevant results are displayed', () => {
      cy.get('#twotabsearchtextbox').type('laptop'); // Enter product name in search bar
      cy.get('#nav-search-submit-button').click(); // Click search button
  
      cy.get('.s-main-slot .s-result-item').should('have.length.at.least', 1); // Check if at least one search result is displayed
    });
  
    // it('Add a product to the cart and verify cart updates', () => {
    //   cy.get('#twotabsearchtextbox').type('laptop');
    //   cy.get('#nav-search-submit-button').click();
  
    //   cy.get('.s-main-slot .s-result-item').first().find('h2 a').click(); // Click on the first product in search results
    //   cy.get('#add-to-cart-button').click(); // Click 'Add to Cart' button
  
    //   cy.get('#nav-cart-count').should('not.have.text', '0'); // Verify cart count is updated
    // });
  
  });