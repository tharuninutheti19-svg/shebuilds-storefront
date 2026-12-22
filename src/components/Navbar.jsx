import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="navbar">
      <Link to="/" className="logo">Basket &amp; Co.</Link>
      <nav>
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/cart">🛒 Cart <span className="badge">{count}</span></NavLink>
      </nav>
    </header>
  );
}
