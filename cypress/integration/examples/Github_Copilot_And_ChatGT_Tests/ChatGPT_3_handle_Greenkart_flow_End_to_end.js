describe('Automation Test for GreenKart', () => {

  it('Should add Carrots to the cart and complete the checkout process', () => {
    // Step 1: Visit the website
    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');

    // Step 2: Type "ca" in the search box
    cy.get('input.search-keyword').type('ca');

    // Step 3: Check if "Carrot" is found and add it to the cart
    cy.get('.products').as('productList'); // Alias for products container
    cy.get('@productList').find('.product').each(($el, index, $list) => {
      const productName = $el.find('.product-name').text();
      if (productName.includes('Carrot')) {
        cy.wrap($el).find('.increment').click().click(); // Increase quantity to 3 (2 clicks as default is 1)
        cy.wrap($el).find('button').click(); // Click 'Add to cart' button for Carrot
      }
    });

    // Step 4: Click on the cart icon
    cy.get('.cart-icon').click();

    // Step 5: Validate that Carrots are in the cart
    cy.get('.cart-preview.active').as('cart');
    cy.get('@cart').find('.product-name').should('contain.text', 'Carrot');

    // Step 6: Click on "Proceed to Checkout"
    cy.get('@cart').find('.action-block button').contains('PROCEED TO CHECKOUT').click();

    // Step 7: Click on "Place Order"
    cy.contains('Place Order').click();

    // Step 8: From choose country drop down, select country "India"
    cy.get('select').select('India');  // Adjust the selector if necessary based on actual dropdown selector

    // Step 9: Check checkbox for Agree to the terms & conditions
    cy.get('input[type="checkbox"]').check();

    // Step 10: Click on Proceed button
    cy.contains('Proceed').click();

    // Step 11: Validate the success message
    cy.contains("Thank you, your order has been placed successfully").should('be.visible');
    cy.contains("You'll be redirected to Home page shortly!").should('be.visible');
  });
});