/// <reference types ="Cypress" />

describe ("My 8th test Suite", function()
{
    it("My 8th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        // cy.get('#opentab').click()
        cy.get('#opentab').invoke('removeAttr', 'target').click()

        cy.origin("https://www.qaclickacademy.com/about.html", () =>
        {
            cy.get('#navbarSupportedContent a[href*="about"]').click()
            cy.get(".mt-50 h2").should('contain', 'Welcome to QAClick Academy ')
        })
    })
})