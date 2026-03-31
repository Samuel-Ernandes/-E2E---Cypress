import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';

const Products = () => {
  const { products, setProducts } = useOutletContext();

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div>
      <h2>Produtos</h2>
      <Link to="/create-product">
        <button data-testid="create-product-button">Criar Produto</button>
      </Link>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id} data-testid="product-row">
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>
              <td>
                <Link to={`/edit-product/${product.id}`}>
                  <button data-testid="edit-product-button">Editar</button>
                </Link>
                <button onClick={() => handleDelete(product.id)} data-testid="delete-product-button">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
