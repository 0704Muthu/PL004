Feature: Facebook Login
    As a user
    I want to log in using my Facebook account
    So that I can access the application easily
    
Scenario: Facebook login
    Given the user is on the login page
    When the user clicks on the "Login with Facebook" button
    Then the user should be redirected to the Facebook login page
    When the user enters valid Facebook credentials
    And the user clicks on the "Log In" button
    Then the user should be redirected back to the application
    And the user should be logged in successfully

# Scenario: Facebook signup
#     Given the user can enterinto the fb home page
#     When the user can click the createnew account button
#     And  the user can enter the firstname and lastname 
#     And the user can select the date of birth
#     And the user can select the gender
#     And the user can enterir their valid mobile number
#     And the user can enter their password
#     And the user can select the signup button
#     Then the user can suucessfully see thier profile name homepage


