describe('Nike Website Login Test', () => {
    it('should login to the Nike account', () => {
        // Visit the Nike website
        cy.visit('https://www.nike.com/in');

        // Click on Sign in button
        // cy.get('button[data-qa="signIn-button"]').click();
        cy.get('[data-testid="desktop-user-menu-item-message-3"]').click();

        // Enter the login ID in the email field
        cy.get('input#username').type('vinukadam213@gmail.com');

        // Click on Continue button
        cy.get('.ripple').click();

        // Enter the password in the password field
        cy.get('input[type="password"]').type('Sun-Jae7971');

        // Click on Sign in button
        cy.get('button[data-qa="login-button"]').click();

        // Enter the 8-digit code in the code field
        cy.get('input[type="tel"]').type('12345678');

        // Click on Continue button
        cy.get('button[data-qa="verify-button"]').click();
    });
});
