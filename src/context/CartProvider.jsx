import { useMemo } from "react";
import { CartContext } from "./cart-context";
import useLocalStorage from "../hooks/useLocalStorage";

export default function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("campuseats-cart", []);

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0),
    [cart],
  );

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce(
    (sum, line) => sum + (Number(line.price) || 0) * (Number(line.qty) || 0),
    0,
  );

  const addToCart = (item) => {
    setCart((currentCart) => {
      const existing = currentCart.find((cartItem) => cartItem.id === item.id);

      if (existing) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: (Number(cartItem.qty) || 0) + 1 }
            : cartItem,
        );
      }

      return [...currentCart, { ...item, qty: 1 }];
    });
  };

  const changeQty = (id, delta) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const value = useMemo(
    () => ({
      cart,
      count,
      total,
      clearCart,
      addToCart,
      changeQty,
      removeFromCart,
    }),
    [cart, count, total, clearCart, addToCart, changeQty, removeFromCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
