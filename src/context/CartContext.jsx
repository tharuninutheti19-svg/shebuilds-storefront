import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();
const STORAGE_KEY = 'cart';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = ({ id, title, price, image }) =>
    setItems((list) =>
      list.some((item) => item.id === id)
        ? list.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...list, { id, title, price, image, quantity: 1 }]
    );

  const changeQuantity = (id, step) =>
    setItems((list) =>
      list.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + step) } : item))
    );

  const removeItem = (id) => setItems((list) => list.filter((item) => item.id !== id));

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  // Add in whole cents to avoid decimal rounding errors
  const total = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;

  return (
    <CartContext.Provider value={{ items, count, total, addToCart, changeQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
