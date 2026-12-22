import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartSummary() {
  const { count, total } = useCart();
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <p>Items: {count}</p>
      <p className="price">Total: ${total.toFixed(2)}</p>
      <Link to="/">Continue Shopping</Link>
    </aside>
  );
}
