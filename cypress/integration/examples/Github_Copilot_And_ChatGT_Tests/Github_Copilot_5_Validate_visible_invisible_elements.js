describe('Validate Visible and Invisible Elements', () => {
    it('Should validate visible and invisible elements', () => {
        // Visit the URL
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/');

        // Validate visible elements
        cy.get('#displayed-text').should('be.visible');
        cy.get("#hide-textbox").click()
        // Validate invisible elements
        cy.get('#displayed-text').should('not.be.visible');
        cy.get("#show-textbox").click()
        // Validate visible elements
        cy.get('#displayed-text').should('be.visible');     
    });

});