import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add to cart — jо already hoy to quantity++ karo
  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item._id === product._id); //.find :  item exists ke nahi check karva
      if (exists) {
        return prev.map(
          (
            item, //.map: quantity update
          ) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Quantity increase
  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // Quantity decrease — 1 thi ochhu thay to remove
  const decreaseQty = (id) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i._id === id);
      if (item?.quantity === 1) return prev.filter((i) => i._id !== id);
      return prev.map((i) =>
        i._id === id ? { ...i, quantity: i.quantity - 1 } : i,
      );
    });
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id)); //filter : item remove karva
  };

  // Clear cart
  const clearCart = () => setCartItems([]);

  // Total items count (for badge)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0); //reduce :js i array method , total items and total price karva mate use

  // Total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.product_data?.prize || 0) * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
