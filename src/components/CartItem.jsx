import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { changeQuantity, removeItem } = useCart();
  return (
    <li className="cart-item">
      <img src={item.image} alt="" />
      <div>
        <h2>{item.title}</h2>
        <p>${item.price.toFixed(2)} each</p>
        <div className="quantity">
          <button aria-label="Decrease quantity" disabled={item.quantity === 1} onClick={() => changeQuantity(item.id, -1)}>−</button>
          <span>{item.quantity}</span>
          <button aria-label="Increase quantity" onClick={() => changeQuantity(item.id, 1)}>+</button>
          <button className="link" onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      </div>
      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
    </li>
  );
}
