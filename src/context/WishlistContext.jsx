import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setWishlist([]);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get("/wishlist");
      setWishlist(data);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isWishlisted = (productId) => wishlist.some((p) => p._id === productId);

  const toggleWishlist = async (product) => {
    if (!user) return false; // caller should redirect to login

    if (isWishlisted(product._id)) {
      setWishlist((prev) => prev.filter((p) => p._id !== product._id));
      await api.delete(`/wishlist/${product._id}`);
    } else {
      setWishlist((prev) => [...prev, product]);
      await api.post(`/wishlist/${product._id}`);
    }
    return true;
  };

  return (
    <WishlistContext.Provider value={{ wishlist, loading, isWishlisted, toggleWishlist, refetch: fetchWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
