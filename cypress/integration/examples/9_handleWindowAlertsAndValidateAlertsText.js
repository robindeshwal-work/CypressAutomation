/// <reference types ="Cypress" />

describe ("My 7th test Suite", function()
{
    it("My 7th test case", function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        cy.get("#alertbtn").click()
        cy.get("#confirmbtn").click()

        cy.on('window:alert', (str) =>
            {
                expect(str).to.equal('Hello , share this practice page and share your knowledge')
            })

        cy.on('window:confirm', (str) =>
            {
                expect(str).to.equal('Hello , Are you sure you want to confirm?')
            })
    })

})
