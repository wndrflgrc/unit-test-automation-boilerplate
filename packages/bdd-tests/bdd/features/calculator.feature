Feature: Basic calculator
  As a QA engineer
  I want executable behavior scenarios
  So that business expectations stay readable and testable

  Scenario: Add two numbers
    Given the first number is 7
    And the second number is 5
    When I add both numbers
    Then the result should be 12
