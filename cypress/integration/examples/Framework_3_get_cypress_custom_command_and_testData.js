// <reference types ="Cypress" />
describe("my framework", function()
{
    before(function()
    {   
        cy.fixture('example.json').then(function(data)
        {
            this.data=data
        })
    })

    it("my framework test", function()
    {
        cy.visit("https://rahulshettyacademy.com/angularpractice/")
        cy.get('input[name="name"]:nth-child(2)').type(this.data.name)
        cy.get('select').select(this.data.gender)
        // Validate the value of a textbox is equal to the desired value
        cy.get(':nth-child(4) > .ng-untouched').should('have.value',this.data.name)
        // Validate that a radio button is disabled
        cy.get('#inlineRadio3').should('be.disabled')
        // Validate the minlength of name textbox is 2
        cy.get('input[name="name"]:nth-child(2)').should('have.attr','minlength',2)
        cy.get(':nth-child(2) > a.nav-link').click()   // click on Shop link
        // cy.pause() // It will pause the execution for you to debug or something
        // We have written cypress custom command/method "SelectProduct" in
        //  "cypress/support/command.js"  and calling that "SelectProduct" method below
        this.data.productName.forEach(function(element)
        {
                cy.SelectProduct(element)
        });
       
    })
})