describe('Auto Suggest Dropdown Test', () => {
    it('should select India from the auto-suggest dropdown', () => {
      // Visit the specified URL
      cy.visit('https://rahulshettyacademy.com/AutomationPractice/#/');
  
      // Type "Ind" into the auto-suggest dropdown input field
      cy.get('#autocomplete').type('Ind');
  
      // Wait for the suggestions to appear and select "India"
      cy.get('.ui-menu-item div').each(($el, index, $list) => {
        if ($el.text() === 'India') {
          cy.wrap($el).click();
        }
      });
       // write a code to validate the selected country is India   
      cy.get('#autocomplete').should('have.value', 'India');

    });
  });
