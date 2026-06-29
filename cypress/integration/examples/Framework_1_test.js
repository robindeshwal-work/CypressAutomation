// / <reference types ='Cypress' />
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
        cy.get('h4.card-title').each(($el,index,$list) =>
        {
            if($el.text().includes('Blackberry'))
            {
                cy.get('button.btn.btn-info').eq(index).click()
            }
        })

    })
})