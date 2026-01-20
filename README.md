**Cypress UI Automation Project**
Overview:
This project demonstrates UI test automation using Cypress.
The focus is on reliability, clear assertions, and clean test design, following the requirement of 3 UI tests only.

**Tech Stack**
-Cypress (UI testing)
-JavaScript
-Node.js
-Public demo applications

**Installation**
npm install

**Run Tests**
UI Tests (SauceDemo)
npx cypress run
or open Cypress Test Runner:
npx cypress open

**Test Coverage**
1. Successful Login
- Login using valid credentials
- Verify user is redirected to the inventory page

2. Add Item to Cart
- Add at least one item to cart
- Verify cart badge count
- Verify item appears in cart page

3. Negative Login
- Login with invalid credentials
- Verify correct error message is displayed

**UI Target: https://www.saucedemo.com**

**Assumptions & Limitations**
•	Tests run against public demo environments
•	Static test data is used
•	No mobile, performance, or security testing
•	No cross-browser coverage

**Short Note**
The main challenge was ensuring stable selectors and avoiding flaky UI tests.
I focused on validating only critical user flows with clear behavioral assertions.
The approach prioritizes code readability, reliability, and maintainability over test quantity.







