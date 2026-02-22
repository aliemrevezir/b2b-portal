'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CartItem, Product } from '@/lib/types';
import * as store from '@/lib/store';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (product: Product, quantity: number) => void;
  updateItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  refresh: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);

  const refresh = useCallback(() => {
    setItems(store.getCart());
    setItemCount(store.getCartItemCount());
    setTotal(store.getCartTotal());
  }, []);

  useEffect(() => {
    store.initializeStore();
    refresh();
  }, [refresh]);

  const addItem = (product: Product, quantity: number) => {
    store.addToCart(product, quantity);
    refresh();
  };

  const updateItem = (productId: string, quantity: number) => {
    store.updateCartItem(productId, quantity);
    refresh();
  };

  const removeItem = (productId: string) => {
    store.removeFromCart(productId);
    refresh();
  };

  const clear = () => {
    store.clearCart();
    refresh();
  };

  return (
    <CartContext.Provider value={{ items, itemCount, total, addItem, updateItem, removeItem, clear, refresh }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
