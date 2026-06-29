Feature: Validate to visit website and click on some links

    Basic Test case with Cucumber BDD
    @Smoke
    Scenario: Ecommerce products delivery
    Given I open ecommerce website
    When I click on shop tab
    And I Click on checkout button
    Then I click on continue shopping