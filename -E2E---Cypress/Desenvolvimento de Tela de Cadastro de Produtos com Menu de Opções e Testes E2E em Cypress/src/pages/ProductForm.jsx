import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useOutletContext } from 'react-router-dom';

const ProductForm = () => {
  const { products, setProducts } = useOutletContext();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const product = products.find(p => p.id === parseInt(id));
      if (product) {
        setName(product.name);
        setPrice(product.price);
        setCategory(product.category);
      }
    }
  }, [id, products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      id: id ? parseInt(id) : Date.now(),
      name,
      price,
      category,
    };

    if (id) {
      setProducts(products.map(p => (p.id === parseInt(id) ? newProduct : p)));
    } else {
      setProducts([...products, newProduct]);
    }
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div>
      <h2>{id ? 'Editar Produto' : 'Criar Produto'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} data-testid="product-name-input" required />
        </div>
        <div>
          <label>Preço:</label>
          <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} data-testid="product-price-input" required />
        </div>
        <div>
          <label>Categoria:</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} data-testid="product-category-input" required />
        </div>
        <button type="submit" data-testid="save-product-button">Salvar</button>
        <button type="button" onClick={handleCancel} data-testid="cancel-product-button">Cancelar</button>
      </form>
    </div>
  );
};

export default ProductForm;
