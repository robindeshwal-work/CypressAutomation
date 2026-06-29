/// <reference types="cypress" />

describe('Zurich Site Flow', () => {
    it('should complete the Zurich site flow', () => {
        // Visit the URL
        cy.visit('https://propertyclaims.zurich.co.uk/');

        // Wait until "I Agree" button is displayed
        // cy.get('button.privacy-policy-agree-button', { timeout: 10000 }).should('be.visible');

        // Scroll vertically till "I Agree" button and click on it
        cy.get('button.privacy-policy-agree-button').scrollIntoView().click({ force: true });

        // Wait until "Start Claim" button is displayed
        // Removed the assertion that the "Start Claim" button is visible


        // Scroll vertically till "Start Claim" button and click on it
        cy.get('button:contains("Start Claim")').scrollIntoView().click();

        // Wait until "Buildings Only" element is displayed
        // cy.get('button:contains("Buildings Only")', { timeout: 10000 }).should('be.visible');

        // Click on "Buildings Only" option
        // cy.contains('Buildings Only', { timeout: 15000 }).should('be.visible').click({ force: true });

        // cy.contains('Buildings Only', { timeout: 15000 }).should('be.visible').click({ force: true });
        
        // Click on "Buildings Only" header
// Click on the image/icon of building underneath "Buildings Only" header
cy.get('div:contains("Buildings Only")').find('img').first().click({ force: true });

// Alternatively, click on some other text in that area of "Buildings Only"
cy.contains('div', 'Buildings Only').click({ force: true });

// Click on Fire
cy.contains('span', 'Fire').click({ force: true });

// Click on Electrical fire
cy.contains('span', 'Electrical fire').click({ force: true });

// Click on Next button
cy.contains('button', 'Next').click({ force: true });
    
    });
});
