import React from 'react';
import { Link } from 'react-router-dom';

const Menu = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/" data-testid="menu-products">Produtos</Link>
        </li>
        <li>
          <Link to="/about" data-testid="menu-about">Sobre</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
