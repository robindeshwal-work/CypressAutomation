/// <reference types ="Cypress" />

describe ("My fifth test Suite", function()
{
    it("My Fifth test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        cy.get('#autocomplete').type("ind")
        cy.get(".ui-menu-item div").each(($e1, index, $list) =>
            {
                if($e1.text()=="India")
                    {
                        cy.wrap($e1).click()
                    }
            })
        cy.get('#autocomplete').should('have.value','India')
    })
})