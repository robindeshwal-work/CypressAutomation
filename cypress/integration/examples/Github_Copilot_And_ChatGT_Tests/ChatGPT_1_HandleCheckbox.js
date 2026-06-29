describe('Checkbox Validation', () => {
    it('should check and validate the checkbox', () => {
      // Selector for the checkbox with name "Option 1"
      cy.visit("https://rahulshettyacademy.com/AutomationPractice/#/");
    //   const checkboxSelector = 'input[type="checkbox"][name="option1"]';
      const checkboxSelector = '#checkBoxOption1';

      
      // Check if the checkbox is checked, if not, check it
      cy.get(checkboxSelector).then($checkbox => {
        if (!$checkbox.is(':checked')) {
          cy.get(checkboxSelector).check();
        }
  
        // Assert that the checkbox is checked
        cy.get(checkboxSelector).should('be.checked');

        // write code to assert the value of checkbox
        cy.get(checkboxSelector).should('have.value', 'option1');

        // Assert the name of the checkbox
        // cy.get(checkboxSelector)
        //   .parent() // Assuming label or text is the parent element
        //   .should('contain.text', 'option1');
      });
    });
  });