describe('Amazon Search and Add to Cart', () => {
    it('should search for a product and add it to the cart', () => {
      // Visit the Amazon URL
      cy.visit('https://www.amazon.com/');
  
      // Enter text in the search box and press Enter
      cy.get('#twotabsearchtextbox').type('lenovo ideapad 3 12 gb ram{enter}');
  
      // Click on the link containing the specified text in the search results
      cy.contains('Intel Core i3').click();
  
      // Click on Add to Cart button
      cy.get('#add-to-cart-button').click();
  
      // Click on No thanks to bypass protection plan
    //   cy.contains('No Thanks').click();
      cy.contains('No Thanks').click({force:true});

  
      // Click on Go to Cart button
      cy.get('#hlb-view-cart-announce').click();
    });
  });
  