import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // lineId uniquely identifies a cart row: product + size combo (size items with
  // different sizes are separate lines, e.g. same T-Shirt in M and L)
  const lineIdOf = (productId, size) => (size ? `${productId}__${size}` : productId);

  const addToCart = (product, qty = 1, size = null) => {
    const lineId = lineIdOf(product._id, size);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.lineId === lineId);
      if (existing) {
        return prev.map((item) =>
          item.lineId === lineId ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty, size, lineId }];
    });
  };

  const removeFromCart = (lineId) => {
    setCartItems((prev) => prev.filter((item) => item.lineId !== lineId));
  };

  const updateQty = (lineId, qty) => {
    setCartItems((prev) =>
      prev.map((item) => (item.lineId === lineId ? { ...item, qty: Math.max(1, qty) } : item))
    );
  };

  const clearCart = () => setCartItems([]);

  // "Buy Now" flow: stash a single item separately from the cart so checkout
  // can process just this item without touching the user's saved cart.
  const [buyNowItem, setBuyNowItem] = useState(null);

  const buyNow = (product, qty = 1, size = null) => {
    setBuyNowItem({ ...product, qty, size, lineId: lineIdOf(product._id, size) });
  };

  const clearBuyNow = () => setBuyNowItem(null);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartTotal,
        cartCount,
        buyNowItem,
        buyNow,
        clearBuyNow,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
