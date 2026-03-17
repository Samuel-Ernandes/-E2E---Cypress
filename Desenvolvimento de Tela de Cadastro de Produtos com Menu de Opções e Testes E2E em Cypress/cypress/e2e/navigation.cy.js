describe('Fluxo de Navegação pelo Menu', () => {
  it('deve navegar entre as páginas de Produtos e Sobre', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-testid="menu-about"]').click();
    cy.contains('h2', 'Sobre');

    cy.get('[data-testid="menu-products"]').click();
    cy.contains('h2', 'Produtos');
  });
});
