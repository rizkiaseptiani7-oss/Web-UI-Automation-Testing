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