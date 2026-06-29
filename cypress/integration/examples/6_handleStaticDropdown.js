    /// <reference types="Cypress" />

    describe("My 4th test case", function()
    {
        it("My 4th test case", function()
        {
            cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
            cy.get('#dropdown-class-example').select('Option1');
            cy.get('#dropdown-class-example').select('option2').should('have.value','option2')
        })
    })

    