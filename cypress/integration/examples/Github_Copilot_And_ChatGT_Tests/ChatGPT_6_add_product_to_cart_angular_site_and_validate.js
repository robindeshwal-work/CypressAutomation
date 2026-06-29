describe('Angular Practice - Shopping Cart Test', () => {

  it('Should add Blackberry to cart, validate total, and complete purchase', () => {
    // Step 1: Visit the website
    cy.visit('https://rahulshettyacademy.com/angularpractice/');

    // Step 2: Click on "Shop" tab to navigate to the shop page
    cy.get('a.nav-link').contains('Shop').click();

    // Step 3: Search for product "Blackberry" and add it to the cart
    cy.get('.card-title').each(($el, index) => {
      if ($el.text().includes('Blackberry')) {
        // Click the 'Add' button for Blackberry
        cy.get('button.btn-info').eq(index).click();
      }
    });

    // Step 4: Click on the Checkout button
    cy.get('a.nav-link').contains('Checkout').click();

    // Step 5: Validate that Blackberry is available in the cart
    cy.get('h4.media-heading').should('contain.text', 'Blackberry');

    // Step 6: Increase the quantity to 4 for Blackberry
    cy.get('input[class="form-control"]').clear().type('4'); // Adjust quantity to 4

    // Step 7: Remove the Rupee symbol and validate the total numeric value
    cy.get('td[class="text-right"] h3 strong').invoke('text').then((text) => {
      const totalAmount = parseInt(text.replace(/[^\d]/g, ''), 10); // Removes non-numeric characters
      expect(totalAmount).to.eq(200000); // Validate the total is 200000
    });

    // Step 8: Click on the "Checkout" button to proceed
    cy.contains('Checkout').click();

    // Step 9: Enter "Ind" in dynamic dropdown and select "India"
    cy.get('#country').type('Ind');
    cy.get('.suggestions > ul > li > a').each(($el) => {
      if ($el.text().includes('India')) {
        cy.wrap($el).click();
      }
    });

    // Step 10: Check "I agree with the terms & Conditions" checkbox
    cy.get('#checkbox2').check({ force: true });

    // Step 11: Click on the "Purchase" button to complete the order
    cy.get('input[type="submit"]').click();

    // Step 12: Validate the success message is displayed
    cy.get('.alert-success').should('contain.text', 'Success! Thank you! Your order will be delivered in next few weeks :-).');
  });

});
