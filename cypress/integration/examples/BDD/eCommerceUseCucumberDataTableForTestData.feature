Feature: Filling data on web form and validation
    @Regression
    Scenario: Filling the form to shop
    Given I open ecommerce page
    When I fill the form details
    | Name      | Gender |
    | Arjun   | Male |

    Then validate the forms behavior
    And Select the shop page