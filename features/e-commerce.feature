Feature: E-commerce validations

@Regression
Scenario: Placing the order

Given Login to E-commerce with "hangi@example.com" and "Learning@830$3mK2"
When Add "ZARA COAT 3" to cart
Then verify "ZARA COAT 3" is displayed in the cart
When Enter valid details and place order
Then verify order is present in order history page

@Validation
Scenario Outline: Validating error message for invalid login credentials

Given Login to E-commerce2 with "<username>" and "<password>"
Then Verified error message is displayed

Examples:
    | username      | password           |
    | rahulshetty   | Learning@830$3mK2  | 
    | rahulshetty   | Learning@098$3mK2  | 
    