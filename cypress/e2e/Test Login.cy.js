describe('Login Test', () => {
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