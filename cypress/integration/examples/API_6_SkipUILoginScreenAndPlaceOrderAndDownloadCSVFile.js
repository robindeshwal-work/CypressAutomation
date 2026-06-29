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

            cy.get(".card-body button:last-of-type").eq(1).click()
            cy.contains("Cart").click()
            // cy.get("[rouerlink*='cart']").click()
            cy.contains("Checkout").click()
            cy.get("[placeholder*='Country']").type("ind")
            cy.get('.ta-results button').each(($e1,index,$list) =>
            {
                if($e1.text()== " India")
                {
                    cy.wrap($e1).click()
                }

            })
            cy.get(".action__submit").click()
            cy.wait(2000)
            cy.contains("Click To Download Order Details in CSV").click()
    })

        });