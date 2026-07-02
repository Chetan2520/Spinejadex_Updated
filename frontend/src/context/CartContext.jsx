import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { token } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    const storedToken = localStorage.getItem("token") || token;
    if (!storedToken) {
      setCartCount(0);
      return;
    }

    try {
      const config = { headers: { Authorization: `Bearer ${storedToken}` } };
      const apiUrl = import.meta.env.VITE_API_URL;
      const res = await axios.get(`${apiUrl}/cart`, config);
      if (Array.isArray(res.data)) {
        // Calculate total items (sum of quantities)
        const count = res.data.reduce((acc, item) => acc + item.quantity, 0);
        setCartCount(count);
      }
    } catch (error) {
      console.error("Cart Count Error:", error);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, [token]);

  return (
    <CartContext.Provider value={{ cartCount, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
