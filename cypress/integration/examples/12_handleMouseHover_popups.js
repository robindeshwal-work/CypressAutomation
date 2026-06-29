/// <reference types ="Cypress" />

describe ("My 10th test Suite", function()
{
    it("My 10th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/")
        // Cypress does not handle Mouse hover directly, we need to handle it using Javascript
        // One way is that, we can invoke 'Show' as below and then those components will be visible      
        // either use this method -- start
        // cy.get('div.mouse-hover-content').invoke('show')
        // cy.contains('Top').click()
        // cy.url().should('include','top')
        // either use this method -- end

        // Cypress has the capability to click on hidden elements too, 
        // so we can use method "force:true" in click() method as below and then it can click on hidden elements
        // Or Use below method -- start
        cy.contains('Top').click({force:true})
        cy.url().should('include','top')
        // Or Use below method -- end
    })
})