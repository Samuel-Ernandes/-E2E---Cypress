import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Menu from './components/Menu';
import './index.css';

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Produto A', price: '100', category: 'Categoria X' },
    { id: 2, name: 'Produto B', price: '200', category: 'Categoria Y' },
  ]);

  return (
    <div>
      <Menu />
      <main>
        <Outlet context={{ products, setProducts }} />
      </main>
    </div>
  );
}

export default App;
