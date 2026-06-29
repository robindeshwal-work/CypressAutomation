/// <reference types="Cypress" />
describe('My Second Test suite', function()
{
    it('My Second test case', function()
    {
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
        cy.get('.search-keyword').type("ca");
        cy.wait(2000);
        cy.get('.product').should('have.length',5);
        cy.get('.product:visible').should('have.length',4);
        // we will use aliasing (with command 'as') to avoid repeating the same locators multiple times
        cy.get('.products').as('elementLocator')
        cy.get('@elementLocator').find('.product').should('have.length',4);
        cy.get('@elementLocator').find('.product').eq(2).contains('ADD TO CART').click();
        cy.get('@elementLocator').find('.product').each(($e1, index, $list) => 
        {
            const vegName=$e1.find('h4.product-name').text()
            if(vegName.includes('Cashews'))
            {
                cy.wrap($e1).contains('ADD TO CART').click()
            }
         })

        cy.get('.cart-icon').click()
        cy.contains('PROCEED TO CHECKOUT').click()
        cy.contains('Place Order').click()
        
    })
})