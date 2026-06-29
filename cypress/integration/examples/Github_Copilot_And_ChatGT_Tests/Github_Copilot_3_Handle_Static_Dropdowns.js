describe('Static Dropdown Test', () => {
    it('Should select a value from the static dropdown', () => {
        // Visit the URL
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/');

        // Find the dropdown element and select a value
        cy.get('#dropdown-class-example').select('Option1');

        // Assert that the selected value is correct
        cy.get('#dropdown-class-example').should('have.value', 'option1');
    });
});