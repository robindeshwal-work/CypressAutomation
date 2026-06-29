describe('Handle Radio Button', () => {
    it('should click on a radio button and assert its selection', () => {
        // Visit the webpage containing the radio button
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/')

        // Find the radio button element and click on it
        cy.get("[value='radio3']").click()

        // Assert that the radio button is selected
        cy.get("[value='radio3']").should('be.checked')

        // Click on another radio button
        cy.get("[value='radio2']").click()

        // Assert that the first radio button is not selected
        cy.get("[value='radio3']").should('not.be.checked')

    })  
})