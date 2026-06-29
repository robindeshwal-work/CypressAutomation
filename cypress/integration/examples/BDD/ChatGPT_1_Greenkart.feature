Feature: Place an order on GreenKart website

  Scenario: Add items to cart and place order
    Given I visit the url "https://rahulshettyacademy.com/seleniumPractise/#/"
    When I type "ca" in the search box
    And I increase the quantity of "Carrot" to 3 if found
    And I add "Cashews" to the cart with a quantity of 3
    Then I click on the cart icon to view the items
    And I validate that "Carrot" is added to the cart
    When I click on the "Proceed to checkout" button
    And I click on "Place Order"
    Then I select "India" from the country dropdown
    And I check the "Agree to the terms & conditions" checkbox
    When I click on the "Proceed" button
    Then I should see the text "Thank you, your order has been placed successfully"
    And I should see the message "You'll be redirected to Home page shortly!"
