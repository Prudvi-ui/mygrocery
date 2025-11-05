import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const loadCartCount = async () => {
      try {
        const stored = await AsyncStorage.getItem('Count');
        if (stored !== null) setCartCount(parseInt(stored));
      } catch (e) {
        console.error('Error loading cart count:', e);
      }
    };
    loadCartCount();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('Count', cartCount.toString());
  }, [cartCount]);

  return (
    <CartContext.Provider value={{ cartCount, setCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
