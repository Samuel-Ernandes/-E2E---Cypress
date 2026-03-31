describe('Fluxo de Exclusão de Produto', () => {
  it('deve excluir um produto com sucesso', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-testid="product-row"]').first().within(() => {
        cy.get('[data-testid="delete-product-button"]').click();
    });

    cy.get('[data-testid="product-row"]').should('not.contain', 'Produto A');
  });
});
