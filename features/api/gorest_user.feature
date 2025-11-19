Feature: GoRest user CRUD operations
  Background:
    Given I have a valid GoRest token

  Scenario: Create a new user
    When I create a new user with random data
    Then the user resource should be created
    And I can retrieve the user by id

  Scenario: Update the user
    Given I created a user
    When I update the user's name
    Then the updated name should be saved
