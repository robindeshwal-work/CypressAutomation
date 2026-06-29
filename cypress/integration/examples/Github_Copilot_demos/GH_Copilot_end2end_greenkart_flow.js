describe('GreenKart Automation', () => {
  it('should add Carrot to the cart and place an order', () => {
      // Visit the URL
      cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');

      // Search for "ca"
      cy.get('.search-keyword').type('ca');

      // Check if "Carrot" is found and increase quantity to 3
      cy.get('.products').find('.product').each(($el, index, $list) => {
          const textVeg = $el.find('h4.product-name').text();
          if (textVeg.includes('Carrot')) {
              cy.wrap($el).find('.increment').click().click(); // Increase quantity to 3
              cy.wrap($el).find('button').click(); // Add to cart
          }
      });

      // Click on cart icon
      cy.get('.cart-icon').click();

      // Validate that Carrot has been added to the cart
      cy.get('.cart-preview').contains('Carrot - 1 Kg').should('be.visible');

      // Click on "Proceed to checkout" button
      cy.get('.action-block button').contains('PROCEED TO CHECKOUT').click();

      // Click on place order
      cy.contains('Place Order').click();

      // Select country "India"
      cy.get('select').select('India');

      // Check checkbox for Agree to the terms & conditions
      cy.get('input[type="checkbox"]').check();

      // Click on Proceed button
      cy.contains('Proceed').click();

      // Validate the success message
      cy.contains("Thank you, your order has been placed successfully").should('be.visible');
  });
});