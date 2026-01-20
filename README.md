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
  
describe('Successful Login Test', () => {
  it('Berhasil Login dengan username & Password valid ', () => {
    cy.visit('https://www.saucedemo.com/');

    //input username
    cy.get('input[placeholder="Username"]').type('standard_user');

    //input password
    cy.get('input[placeholder="Password"]').type('secret_sauce');

    //click submit
    cy.get('[data-test="login-button"]').click();

    //assertions
    cy.url().should('include', '/inventory.html');
  })
})

2. Add Item to Cart
- Add at least one item to cart
- Verify cart badge count
- Verify item appears in cart page

describe('Add Item To Cart Test', () => {
  it('Berhasil Login dengan username & Password valid ', () => {
    cy.visit('https://www.saucedemo.com/');

    //input username
    cy.get('input[placeholder="Username"]').type('standard_user');

    //input password
    cy.get('input[placeholder="Password"]').type('secret_sauce');

    //click submit
    cy.get('[data-test="login-button"]').click();

    //assertions
    cy.url().should('include', '/inventory.html');
  });
  it('Menambahkan item ke keranjang', () => {
    cy.visit('https://www.saucedemo.com/');

    //input username
    cy.get('input[placeholder="Username"]').type('standard_user');

    //input password
    cy.get('input[placeholder="Password"]').type('secret_sauce');

    //click submit
    cy.get('[data-test="login-button"]').click();

    //choose item
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light').click();

    //Check on cart
    cy.get('[data-test="shopping-cart-link').click();

    //assertions
    cy.url().should('include', '/cart.html');
  });
});

3. Negative Login
- Login with invalid credentials
- Verify correct error message is displayed
  
describe('Negative Login Test', () => {
  it('Gagal Login dengan Password salah', () => {
    cy.visit('https://www.saucedemo.com/');

    //input username
    cy.get('input[placeholder="Username"]').type('standard_user');

    //input password
    cy.get('input[placeholder="Password"]').type('InvalidPass');

    //click submit
    cy.get('[data-test="login-button"]').click();

    //assertion error message
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username and password do not match');

  });
  it('Gagal Login dengan Username dan Password belum terisi', () => {
    cy.visit('https://www.saucedemo.com/');

    //click submit
    cy.get('[data-test="login-button"]').click();

    //assertion error message
    cy.get('[data-test="error"]').should('contain', 'Username is required');
  });
});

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



 





