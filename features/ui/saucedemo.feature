Feature: Sauce Demo product flows
  As a user
  I want to sort products and complete checkout

  Background:
    Given I open the Saucedemo homepage
    And I login with standard user

  Scenario: Sort products by Price (low to high)
    When I sort products by "Price (low to high)"
    Then products should be sorted ascending by price

  Scenario: Checkout a product successfully
    Given I add product "Sauce Labs Backpack" to the cart
    And I go to the cart
    When I checkout with first name "John" last name "Doe" postal code "12345"
    Then I should see order confirmation
