// <reference types ="Cypress" />
describe("my framework", function()
{
    it("my framework test", function()
    {   
        // with below fixture method, we get data from "fixtures/example.json" file
        cy.fixture('example').then((data) => 
        {
               // Access the test data from example.json file
                const userName = data.name;
                const userGender = data.gender;
            
        cy.visit("https://rahulshettyacademy.com/angularpractice/")
        cy.get('input[name="name"]:nth-child(2)').type(userName)
        cy.get('select').select(userGender)
        // cy.pause() // It will pause the execution for you to debug or something

        // Validate the value of a textbox is equal to the desired value
        cy.get(':nth-child(4) > .ng-untouched').should('have.value',userName)
        // Validate that a radio button is disabled
        cy.get('#inlineRadio3').should('be.disabled')
        // Validate the minlength of name textbox is 2
        cy.get('input[name="name"]:nth-child(2)').should('have.attr','minlength',2)
        cy.get(':nth-child(2) > a.nav-link').click()   // click on Shop link
    })
})
})