describe('Angular Practice Form Automation', () => {

  it('Should fill out and submit the form with validations', () => {
    // Step 1: Visit the website
    cy.visit('https://rahulshettyacademy.com/angularpractice/');

    // Step 2: Enter "Shalini Deshwal" in the Name text box
    cy.get('input.form-control[name="name"]').eq(0).type('Shalini Deshwal');  // First input for Name

    // Step 3: Enter "Shalini@gmail.com" in the email text box
    cy.get('input.form-control[name="email"]').type('Shalini@gmail.com'); // Email input

    // Step 4: Enter "Shalu123" in the Password text box
    cy.get('input#exampleInputPassword1').type('Shalu123'); // Password input

    // Step 5: Check the checkbox with the text "Check me out if you Love IceCreams!"
    cy.get('input#exampleCheck1').check(); // Checkbox for Ice Creams

    // Step 6: Select Gender Female from the Gender drop-down
    cy.get('select#exampleFormControlSelect1').select('Female'); // Gender dropdown

    // Step 7: Select the "Employed" radio button for Employment Status
    cy.get('input#inlineRadio2').check(); // Radio button with value 'Employed'

    // Step 8: Validate that the radio button "Entrepreneur (disabled)" is disabled
    cy.get('input#inlineRadio3').should('be.disabled'); // Disabled radio button for Entrepreneur

    // Step 9: Select the date of birth "01/01/2000" in the date of birth calendar
    cy.get('input[name="bday"]').type('2000-01-01'); // Date of birth input

    // Step 10: Validate that "Shalini Deshwal" is entered in the "Two-way Data Binding example" textbox
    cy.get('h4 input[name="name"]').should('have.value', 'Shalini Deshwal'); // Two-way data binding validation

    // Step 11: Click the Submit button
    cy.get('input.btn-success[type="submit"]').click(); // Submit button

    // Step 12: Validate the success message is displayed
    cy.get('.alert-success').should('contain.text', 'Success! The Form has been submitted successfully!');
  });

});
