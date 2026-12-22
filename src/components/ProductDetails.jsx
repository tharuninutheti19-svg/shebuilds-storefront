import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductDetails({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const handleAdd = () => { addToCart(product); setAdded(true); };
  return (
    <div className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <p>{product.category}</p>
        <p>★ {product.rating?.rate} from {product.rating?.count} ratings</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <button onClick={handleAdd}>{added ? 'Add another' : 'Add to cart'}</button>
        <p aria-live="polite">{added && 'Added to cart'}</p>
      </div>
    </div>
  );
}
