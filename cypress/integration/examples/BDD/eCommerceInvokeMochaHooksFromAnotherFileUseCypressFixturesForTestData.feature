Feature: End to end ecommerce validation

    Scenario: Ecommerce products delivery
    Given I open ecommerce page
    When I add items to cart
    And validate the total prices
    Then Select the country submit and verify Success message