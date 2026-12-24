import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

// Keep the cart in one shared place so the header and pages see the same items.
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shoply-cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('shoply-cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    const oldItem = cart.find((item) => item.id === product.id);
    if (oldItem) {
      setCart(cart.map((item) => item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function changeQuantity(productId, amount) {
    const updatedCart = cart
      .map((item) => item.id === productId ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  }

  function removeFromCart(productId) {
    setCart(cart.filter((item) => item.id !== productId));
  }

  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);
  const cartTools = { cart, itemCount, addToCart, changeQuantity, removeFromCart };
  return <CartContext.Provider value={cartTools}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
