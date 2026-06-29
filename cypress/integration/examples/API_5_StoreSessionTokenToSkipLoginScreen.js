// <reference types="Cypress" />

describe('Store Session Token', () => 
{
    it('Store Session Token', () => 
    {
        // LoginAPI is custom cypress command we created in "Cypress/support/command.js"
        cy.LoginAPI().then(function() 
        {
            cy.visit("https://rahulshettyacademy.com/client", 
            {       
                    // onbeforeLoad will set token before loading the page
                    onBeforeLoad: function(window) 
                    {
                        // Perform actions before the window loads
                        window.localStorage.setItem('token', Cypress.env('token'));
                    }
            });
        });
    });
});