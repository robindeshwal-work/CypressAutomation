///<reference types='Cypress' />

 describe('My third test suite', function()
 {
    it('My third test case', function()
    {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
        cy.get('#checkBoxOption1').click() // It will click on the checkbox icon
        cy.get('#checkBoxOption1').check() // it will check if checkbox is checked or not, 
        // if it is checked, it will not do anything, if not checked, it will check the checkbox
        cy.get('#checkBoxOption2').check()
        cy.get('#checkBoxOption3').check().should('be.checked').and('have.value','option3')
        cy.get('#checkBoxOption3').uncheck().should('not.be.checked').and('have.value','option3')
        //  to  Uncheck multiple checkboxes
        cy.get('input[type="checkbox"]').uncheck()
    })
 })
