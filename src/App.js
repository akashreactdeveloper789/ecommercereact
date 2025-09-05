import logo from './logo.svg';
import './App.css';
import ProductList from './features/products/ProductList';
import CartBadge from './components/CartBadge';
import CartPage from './app/pages/CartPage';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div>
        <CartBadge />
        <h2>Ecommerce app</h2>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/">Home</Link> | <Link to="/cart">Cart</Link>
        </nav>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;