/*
Use the attached angular_practice.html file to find locators. 
As a senior automation Architect, write a code in Cypress Javascript using above angular_practice.html file for below test case:
Visit url https://rahulshettyacademy.com/angularpractice/
Enter value "Robin Deshwal" in Name text box
Enter value "Robin@gmail.com" in email text box
Enter password "Robin123" in Password text box
Check the checkbox with text "Check me out if you Love IceCreams!"
Select Gender Male from Gender Drop down
Select radio button  "Employed" for  Employment Status 
Validate that radio button "Entrepreneur (disabled)" is disabled
select date of birth "01/01/2000" in date of birth calendar
Validate value "Robin Deshwal" is entered in "Two-way Data Binding example" textbox
Click on Submit button
Validate "Success! The Form has been submitted successfully!." is presented.
PFA html file to retrieve locators for this page and use these locators in the code
*/

describe('Angular Practice Form', () => {
    it('should fill and submit the form', () => {
        cy.visit('https://rahulshettyacademy.com/angularpractice/');

        // Enter value in Name text box
        cy.get('input.form-control[name="name"]').eq(0).type('Robin Deshwal');

        // Enter value in email text box
        cy.get('input[name="email"]').type('Robin@gmail.com');

        // Enter password in Password text box
        cy.get('input[type="password"]').type('Robin123');

        // Check the checkbox with text "Check me out if you Love IceCreams!"
        cy.get('input[type="checkbox"]').check();

        // Select Gender Male from Gender Drop down
        cy.get('select').select('Male');

        // Select radio button "Employed" for Employment Status
        cy.get('input[value="option2"]').check();

        // Validate that radio button "Entrepreneur (disabled)" is disabled
        cy.get('input[value="option3"]').should('be.disabled');

        // Select date of birth "01/01/2000" in date of birth calendar
        cy.get('input[name="bday"]').type('2000-01-01');

        // Click on Submit button
        cy.get('input[type="submit"]').click();

        // Validate "Success! The Form has been submitted successfully!" is presented
        cy.get('.alert-success').should('contain', 'Success! The Form has been submitted successfully!');

        // Validate value "Robin Deshwal" is entered in "Two-way Data Binding example" textbox
        cy.get('h4 input.form-control').should('have.value', 'Robin Deshwal');

        
    });
});