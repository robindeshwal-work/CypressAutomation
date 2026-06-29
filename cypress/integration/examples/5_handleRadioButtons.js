/// <reference types ="Cypress" />

describe ("My 5th test Suite", function()
{
    it("My 5th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        cy.get("[value='radio3']").check()
        cy.get("[value='radio3']").should('be.checked')
        cy.get("[value='radio2']").check()
        cy.get("[value='radio3']").should('not.be.checked')

    })

})
