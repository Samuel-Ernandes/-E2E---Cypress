describe('Fluxo de Edição de Produto', () => {
  it('deve editar um produto existente com sucesso', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-testid="product-row"]').first().within(() => {
      cy.get('[data-testid="edit-product-button"]').click();
    });

    cy.get('[data-testid="product-name-input"]').clear().type('Produto Editado');
    cy.get('[data-testid="product-price-input"]').clear().type('150.00');

    cy.get('[data-testid="save-product-button"]').click();

    cy.get('[data-testid="product-row"]').should('contain', 'Produto Editado');
    cy.get('[data-testid="product-row"]').should('contain', '150.00');
  });
});
