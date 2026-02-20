Feature: Error validations

@Validation
Scenario Outline: Validating error message for invalid login credentials

Given Login to E-commerce2 with "<username>" and "<password>"
Then Verified error message is displayed

Examples:
    | username      | password           |
    | rahulshetty   | Learning@830$3mK2  | 
    | rahulshetty   | Learning@098$3mK2  | 
    