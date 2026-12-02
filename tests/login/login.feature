@login
Feature: Login Feature
    Description:
    As a registered user
    I want to log in with my credentials
    So that I can access my account

    Background: 
        Given I am on the login page

    #--------------------- POSITIVE SCENARIO ------------------------
    @smoke
    Scenario Outline: Succesful login with valid credentials
        When I login using <ACCOUNT> account
        Then I am redirected to the <ACCOUNT> main page
        And I validate my <ACCOUNT> username is displayed in the header

        Examples:
            | ACCOUNT   | 
            | "QA"      |
            #| "ADMIN"   |


    @smoke
    Scenario Outline: Unsuccesful login with invalid credentials
        When I click login button using <USERNAME> and <PASSWORD>
        Then I should remain in the login page
        And The error <MESSAGE> should be displayed

        Examples:
            | USERNAME          | PASSWORD                                    | MESSAGE                      |
            #----- USERNAME TESTS ------
            | "test@email.com"  | "password"                                  | "Invalid email or password"  |
            | " "               | "password"                                  | "Email is required"          |
            | "test@"           | "password"                                  | "Email format is invalid"    |
            #----- PASSWORD (BV: 0, 2, 3(MIN), 40(MAX), 41) -----
            | "test@email.com " | ""                                          | "Password is required"       |
            | "test@email.com " | "pa"                                        | "Password length is invalid" |
            | "test@email.com " | "pa3"                                       | "Invalid email or password"  |
            | "test@email.com " | "password10password20password30password40"  | "Invalid email or password"  |
            | "test@email.com " | "password10password20password30password40p" | "Password length is invalid" |