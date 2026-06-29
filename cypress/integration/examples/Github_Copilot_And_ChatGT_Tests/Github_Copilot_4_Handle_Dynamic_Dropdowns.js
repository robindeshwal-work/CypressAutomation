describe('Handle Dynamic Dropdowns', () => {
    it('Selects country India from Auto Suggest Dynamic dropdown', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/');

        // Type "Ind" in the Auto Suggest Dynamic dropdown
        cy.get('#autocomplete').type('Ind');

        // Select country India from the dropdown options
        cy.get('.ui-menu-item div').each(($el, index, $list) => {
            if ($el.text() === 'India') {
                cy.wrap($el).click();
            }
        });
        cy.get('#autocomplete').should('have.value', 'India');

    });
});

