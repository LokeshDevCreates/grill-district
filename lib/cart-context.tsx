"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Burger } from "@/types";

export interface CartItem {
  burger: Burger;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (burger: Burger) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((burger: Burger) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.burger.id === burger.id);
      if (existing) {
        return prev.map((i) =>
          i.burger.id === burger.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { burger, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.burger.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.burger.id !== id));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.burger.id === id ? { ...i, quantity: qty } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const total = items.reduce((sum, i) => sum + i.burger.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
