describe('Checkbox Test', () => {
    it('Should check the checkbox with name "option 1"', () => {
        // Visit the webpage containing the checkbox
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/');``

        // Find the checkbox element by its name attribute and check it
        cy.get('#checkBoxOption1').check();

        // Assert that the checkbox is checked
        cy.get('#checkBoxOption1').should('be.checked');

        cy.get('#checkBoxOption2').should('not.be.checked');

        // Assert the value of the checkbox with name "option 1"
        cy.get('#checkBoxOption1').should('have.value', 'option1');

   
    });
});


