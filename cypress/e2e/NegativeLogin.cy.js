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