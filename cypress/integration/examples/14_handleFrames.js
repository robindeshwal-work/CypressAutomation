/// <reference types ="Cypress" />
/// <reference types ="cypress-iframe" />
import 'cypress-iframe';

describe ("My 8th test Suite", function()
{
    it("My 8th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        cy.frameLoaded('#courses-iframe')
        cy.iframe().find("a[href*='mentorship']").eq(0).click()
        // The below step to assert the length currently throws some error, will fix it later
        cy.iframe().find("h1[class*='pricing-title']").should('have.length',2)
        cy.iframe().find(".row").should('have.length',2)
    })
})
