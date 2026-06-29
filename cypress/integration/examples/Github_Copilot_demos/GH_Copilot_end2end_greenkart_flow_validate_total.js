describe('GreenKart End to End Flow', () => {
    it('should add Carrot to cart and validate total price', () => {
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
        cy.get('.cart-preview').should('be.visible').find('.product-name').should('contain', 'Carrot');

        // Note down the total price available in cart
        cy.get('.cart-preview.active').find('.amount').should('be.visible').then(($total) => {
            const totalPrice = parseFloat($total.text().replace('₹', ''));

            // Click on "Proceed to checkout" button
            cy.get('.action-block button').contains('PROCEED TO CHECKOUT').click();

            // Validate that total amount in the cart is equal to value present in field "Total" in the table
            cy.get('.wrapperOne .total-price').should('have.text', totalPrice.toString());

            // Click on place order
            cy.get('button').contains('Place Order').click();

            // Select country "India"
            cy.get('select').select('India');

            // Check checkbox for Agree to the terms & conditions
            cy.get('input[type="checkbox"]').check();

            // Click on Proceed button
            cy.get('button').contains('Proceed').click();

            // Validate the success message
            cy.get('.wrapperThree').should('contain', 'Thank you, your order has been placed successfully');
            cy.get('.wrapperThree').should('contain', "You'll be redirected to Home page shortly!");
        });
    });
});
