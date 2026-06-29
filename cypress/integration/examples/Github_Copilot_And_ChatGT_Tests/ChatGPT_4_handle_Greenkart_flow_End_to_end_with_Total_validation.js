describe('Automation Test for GreenKart - Add Carrots and Validate Checkout', () => {

  it('Should add 3 Carrots to the cart, validate total price, and complete the order', () => {
    // Step 1: Visit the website
    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');

    // Step 2: Type "ca" in the search box
    cy.get('input.search-keyword').type('ca'); // Search for products containing "ca"

    // Step 3: Check if "Carrot" is found, increase quantity to 3, and add to cart
    cy.get('.products').as('productList');
    cy.get('@productList').find('.product').each(($el) => {
      const productName = $el.find('h4.product-name').text();
      if (productName.includes('Carrot')) {
        // Increase quantity to 3
        cy.wrap($el).find('a.increment').click().click(); // Increase by 2 to make it 3
        // Click 'Add to cart' button for Carrot
        cy.wrap($el).find('button').contains('ADD TO CART').click(); 
      }
    });

    // Step 4: Click on the cart icon
    cy.get('.cart-icon').click(); // Click on cart icon to view the cart

    // Step 5: Validate that Carrots have been added to the cart
    cy.get('.cart-preview.active').as('cart');
    cy.get('@cart').find('p.product-name').should('contain.text', 'Carrot'); // Validate Carrot is added

    // Step 6: Note down the total price and remove the Rupee symbol
    let totalPrice = 0;
    // cy.get('@cart').find('.totAmt').invoke('text').then((totalText) => {
      cy.get('@cart').find('.amount').invoke('text').then((totalText) => {

      totalPrice = parseFloat(totalText.replace('₹', '').trim()); // Remove the Rupee symbol and convert to number
      cy.log('Total price:', totalPrice);
    });

    // Step 7: Click on "Proceed to Checkout"
    cy.get('@cart').find('button').contains('PROCEED TO CHECKOUT').click();

    // Step 8: Validate total amount in the cart equals the "Total" field in the table
    cy.get('.cartTable').within(() => {
      // cy.get('.amount').invoke('text').then((cartTotalText) => {
        cy.get('tr td:nth-child(5) p').invoke('text').then((cartTotalText) => {
  
        const totalFromTable = parseFloat(cartTotalText.replace('₹', '').trim());
        expect(totalPrice).to.equal(totalFromTable); // Validate both totals match
      });
    });

    // Step 9: Click on "Place Order"
    cy.contains('Place Order').click();

    // Step 10: Select "India" from the country dropdown
    cy.get('select').select('India'); // Select India from the dropdown

    // Step 11: Agree to the terms and conditions
    cy.get('input[type="checkbox"]').check(); // Check the terms & conditions checkbox

    // Step 12: Click the "Proceed" button
    cy.contains('Proceed').click();

    // Step 13: Validate the success message
    cy.contains('Thank you, your order has been placed successfully').should('be.visible'); // Success message
    cy.contains("You'll be redirected to Home page shortly!").should('be.visible'); // Redirect message
  });

});
