describe('Zurich Claim Process - Buildings Only - Electrical Fire', () => {
    it('should navigate to Zurich claims page, accept terms, and initiate a claim for electrical fire', () => {
      cy.visit('https://propertyclaims.zurich.co.uk/');
  
      // Locate and click "I Agree" button using a reliable strategy (considering Zurich_site.html)
      cy.contains('I Agree', { timeout: 10000 }) // Example using class selector
        .click();
  
      // Locate and click "Start Claim" button using a robust strategy (considering Buildings_Page.html)
      cy.get('.start-claim-button', { timeout: 10000 }) // Example using class selector
        .click();
  
      // Locate and click "Buildings Only" header, considering potential selectors (from Zurich_site.html)
      const buildingsOnlyHeaderSelector =
        '.buildings-only-header' || // Example using class selector
        'h2:contains("Buildings Only")' || // Example using text content
        '[data-testid="buildings-only-header"]'; // Example using data-testid attribute (if available)
  
      cy.get(buildingsOnlyHeaderSelector, { timeout: 10000 })
        .click();
  
      // Locate and click "Fire" using an appropriate strategy (considering Buildings_Page.html)
      const fireSelector =
        '.fire-option' || // Example using class selector
        'button:contains("Fire")' || // Example using text content
        '[data-testid="fire-option"]'; // Example using data-testid attribute (if available)
  
      cy.get(fireSelector, { timeout: 10000 })
        .click();
  
      // Locate and click "Electrical fire" using a suitable selector (considering Buildings_Page.html)
      const electricalFireSelector =
        '.electrical-fire-option' || // Example using class selector
        'label:contains("Electrical fire")' || // Example using text content
        '[data-testid="electrical-fire-option"]'; // Example using data-testid attribute (if available)
  
      cy.get(electricalFireSelector, { timeout: 10000 })
        .click();
  
      // Locate and click "Next" button using a dependable strategy (considering Buildings_Page.html)
      const nextButtonSelector =
        '.next-button' || // Example using class selector
        'button:contains("Next")' || // Example using text content
        '[data-testid="next-button"]'; // Example using data-testid attribute (if available)
  
      cy.get(nextButtonSelector, { timeout: 10000 })
        .click();
  
      // Optional assertion or action on the next page after clicking "Next"
      // ...
    });
  });