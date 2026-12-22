import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

export default function CartPage() {
  const { items } = useCart();
  if (!items.length) {
    return (
      <div className="status">
        <h1>Your cart is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }
  return (
    <>
      <h1>Shopping cart</h1>
      <div className="cart">
        <ul>{items.map((item) => <CartItem key={item.id} item={item} />)}</ul>
        <CartSummary />
      </div>
    </>
  );
}
