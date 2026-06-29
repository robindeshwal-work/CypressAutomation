describe('Angular Practice Form', () => {
    it('should fill out and submit the form correctly', () => {
      // Visit the URL
      cy.visit('https://rahulshettyacademy.com/angularpractice/');
  
      // Enter value in Name text box
    //   cy.get('input[name="name"]').type('Shalini Deshwal');
      cy.get('input[name="name"]:nth-child(2)').type('Shalini Deshwal');
  
      // Enter value in Email text box
      cy.get('input[name="email"]').type('Shalini@gmail.com');
  
      // Enter value in Password text box
      cy.get('input[type="password"]').type('Shalu123');
  
      // Check the checkbox with text "Check me out if you Love IceCreams!"
      cy.get('input[type="checkbox"]').check();
  
      // Select Gender Female from Gender Drop down
      cy.get('select').select('Female');
  
      // Select radio button "Employed" for Employment Status
      cy.get('input[value="option2"]').check();
  
      // Validate that radio button "Entrepreneur (disabled)" is disabled
      cy.get('input[value="option3"]').should('be.disabled');
  
      // Select date of birth "01/01/2000" in date of birth calendar
      cy.get('input[name="bday"]').type('2000-01-01');
  
      // Validate value "Shalini Deshwal" is entered in "Two-way Data Binding example" textbox
    //   cy.get('input[ng-reflect-model="Shalini Deshwal"]').should('have.value', 'Shalini Deshwal');
      cy.get('input[name="name"]:nth-child(1)').should('have.value', 'Shalini Deshwal'); // Two-way data binding validation
  

      // Click on Submit button
      cy.get('input[type="submit"]').click();
  
      // Validate "Success! The Form has been submitted successfully!" is presented
      cy.get('.alert-success').should('contain', 'Success! The Form has been submitted successfully!.');
    });
  });
  