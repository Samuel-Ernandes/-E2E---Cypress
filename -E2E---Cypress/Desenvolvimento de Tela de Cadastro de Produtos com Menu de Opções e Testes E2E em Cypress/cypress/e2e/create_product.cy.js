describe('Fluxo de Criação de Produto', () => {
  it('deve criar um novo produto com sucesso', () => {
    cy.visit('http://localhost:5173/');

    cy.get('[data-testid="create-product-button"]').click();

    cy.get('[data-testid="product-name-input"]').type('Novo Produto');
    cy.get('[data-testid="product-price-input"]').type('50.00');
    cy.get('[data-testid="product-category-input"]').type('Nova Categoria');

    cy.get('[data-testid="save-product-button"]').click();

    cy.get('[data-testid="product-row"]').should('contain', 'Novo Produto');
    cy.get('[data-testid="product-row"]').should('contain', '50.00');
    cy.get('[data-testid="product-row"]').should('contain', 'Nova Categoria');
  });
});
