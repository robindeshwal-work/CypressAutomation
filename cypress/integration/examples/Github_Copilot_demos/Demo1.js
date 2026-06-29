describe('E-commerce Order Test', () => {
    it('Should add 3 Carrots to the cart and place an order', () => {
        // Visit the URL
        cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');

        // Search for "ca" in the search box
        cy.get('.search-keyword').type('ca');
        cy.wait(2000);

        // Check if "Carrot" is found and increase quantity to 3
        cy.get('.products').as('productLocator');
        cy.get('@productLocator').find('.product').each(($el, index, $list) => {
            const textVeg = $el.find('.product-name').text();
            if (textVeg.includes('Carrot')) {
                // Increase quantity to 3
                cy.wrap($el).find('a.increment').click();
                cy.wrap($el).find('a.increment').click();
                // Click on Add to cart
                cy.wrap($el).contains('ADD TO CART').click();
            }
        });

        // Click on the cart icon
        cy.get('.cart-icon').click();

        // Click on 'Proceed to Checkout'
        cy.contains('PROCEED TO CHECKOUT').click();

        // Click on 'Place Order'
        cy.contains('Place Order').click();

        // Select 'India' from the country dropdown
        cy.get('select').select('India');

        // Check the 'Agree to the terms & conditions' checkbox
        cy.get('input[type="checkbox"]').check();

        // Click on 'Proceed' button
        cy.contains('Proceed').click();

        // Validate the success message
        cy.contains('Thank you, your order has been placed successfully').should('be.visible');
        cy.contains("You'll be redirected to Home page shortly!").should('be.visible');
    });
});
