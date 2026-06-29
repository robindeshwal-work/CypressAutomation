/// <reference types="Cypress" />
describe('My first Test suite', function()
{
    it('My first test case', function()
    {
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/");
        cy.get('.search-keyword').type("ca");
        cy.wait(2000);
        cy.get('.product').should('have.length',5);
        cy.get('.product:visible').should('have.length',4);
        cy.get('.products').find('.product').should('have.length',4);
        cy.get('.products').find('.product').eq(2).contains('ADD TO CART').click();
        console.log("test console log asynchronus") // It is not cypress command, it is javascript command, so it will
        //  not execute in sequence. If we want to execute that in sequence, we need to manuall handle it as below

        cy.log("print console log command after this when resolved manually").then(function()
            {
                console.log("print it in sequence now")
            }
        )

        cy.get('.products').find('.product').each(($e1, index, $list) => 
        {
            const vegName=$e1.find('h4.product-name').text()
            if(vegName.includes('Cashews'))
            {
                // cy.wrap($e1).find('button').click() 
                // We can use either above one or below. In above block, button is tag name
                cy.wrap($e1).contains('ADD TO CART').click()
            }
         })

        //  if one cypress command is concatenated with another cypress command, then cypress will take care and 
        // promise will be resolved automatically
        // Example: cy.get('.search-keyword).type('ca') -- here cy.get, and type, both are cypress commands
         // Get the text of Greenkart logo and print it using cy.log
        //  the below 2 lines of code will not work because promise is not resolved in this,
        //  we need to resolve promise manually
        //  Start
        // const logoElement=cy.get('.brand.greenLogo') 
        // here storing something into a variable (const logoElement) is not a cypress command, it is javascript command
        // cy.log(logoElement.text())
        // end

        //  Follow below steps to handle with cypress and resolve promise manually with then method

        cy.get('.brand.greenLogo').then(function(logoElement)
            {
                cy.log("Text of logo is " + logoElement.text())
            })
        
    // Use below assertion to match the text for actual vs expected
    cy.get('.brand').should('have.text','GREENKART')    

    })
})