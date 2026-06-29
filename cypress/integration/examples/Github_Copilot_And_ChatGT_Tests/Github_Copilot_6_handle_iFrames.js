describe('Handle iframes', () => {
    it('Switch to iframe and perform actions', () => {
        // Visit the URL
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/');

        // Switch to the iframe using its index or selector
        cy.get('iframe[name="courses-iframe"]').then(($iframe) => {
            const iframe = $iframe.contents();

            // Perform actions within the iframe
            cy.wrap(iframe).find('.theme-btn').click();
            cy.wrap(iframe).find('#search-courses').type('Cypress');
            cy.wrap(iframe).find('#search-course-button').click();
        });

        // Perform actions outside the iframe
        cy.get('.navbar-brand').click();
    });
});