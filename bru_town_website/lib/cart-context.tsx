"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, ReactNode, useCallback } from "react";
import { CartItem, ExtraItem, MenuItem } from "@/types";

const STORAGE_KEY = "brutown_cart_v1";

type CartContextValue = {
  cart: CartItem[];
  total: number;
  totalItems: number;
  animate: number;
  addItem: (item: MenuItem, extras?: ExtraItem[]) => void;
  addItems: (item: MenuItem, quantity: number, extras?: ExtraItem[]) => void;
  incrementItem: (itemId: string, extras?: ExtraItem[], item?: MenuItem) => void;
  decrementItem: (itemId: string, extras?: ExtraItem[]) => void;
  getQuantity: (itemId: string, extras?: ExtraItem[]) => number;
  removeItem: (itemId: string, extras?: ExtraItem[]) => void;
  clearCart: () => void;
  updateQuantity: (itemId: string, quantity: number, extras?: ExtraItem[]) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [animate, setAnimate] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const hydrated = useRef(false);

  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) setCart(parsed);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const total = useMemo(
    () =>
      cart.reduce((sum, row) => {
        const extrasTotal = (row.extras || []).reduce((eSum, e) => eSum + e.price, 0);
        return sum + (row.item.price + extrasTotal) * row.quantity;
      }, 0),
    [cart]
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, row) => sum + row.quantity, 0),
    [cart]
  );

  const triggerAnimation = useCallback(() => {
    setAnimate((p) => p + 1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAnimate(0), 600);
  }, []);

  const addItem = useCallback((item: MenuItem, extras?: ExtraItem[]) => {
    setCart((prev) => {
      const found = prev.find(
        (row) =>
          row.item.id === item.id &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
      );
      if (found) {
        return prev.map((row) =>
          row.item.id === item.id &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
            ? { ...row, quantity: row.quantity + 1 }
            : row
        );
      }
      return [...prev, { item, quantity: 1, extras }];
    });
  }, []);

  const addItems = useCallback((item: MenuItem, quantity: number, extras?: ExtraItem[]) => {
    setCart((prev) => {
      const found = prev.find(
        (row) =>
          row.item.id === item.id &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
      );
      if (found) {
        return prev.map((row) =>
          row.item.id === item.id &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
            ? { ...row, quantity: row.quantity + quantity }
            : row
        );
      }
      return [...prev, { item, quantity, extras }];
    });
  }, []);

  const incrementItem = useCallback((itemId: string, extras?: ExtraItem[], item?: MenuItem) => {
    setCart((prev) => {
      const found = prev.find(
        (row) =>
          row.item.id === itemId &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
      );
      if (found) {
        return prev.map((row) =>
          row.item.id === itemId &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
            ? { ...row, quantity: row.quantity + 1 }
            : row
        );
      }
      if (item) {
        return [...prev, { item, quantity: 1, extras }];
      }
      return prev;
    });
  }, []);

  const decrementItem = useCallback((itemId: string, extras?: ExtraItem[]) => {
    setCart((prev) => {
      const found = prev.find(
        (row) =>
          row.item.id === itemId &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
      );
      if (!found || found.quantity <= 1) {
        return prev.filter(
          (row) =>
            !(row.item.id === itemId &&
              JSON.stringify(row.extras || []) === JSON.stringify(extras || []))
        );
      }
      return prev.map((row) =>
        row.item.id === itemId &&
        JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
          ? { ...row, quantity: row.quantity - 1 }
          : row
      );
    });
  }, []);

  const getQuantity = useCallback((itemId: string, extras?: ExtraItem[]) => {
    const row = cart.find(
      (r) =>
        r.item.id === itemId &&
        JSON.stringify(r.extras || []) === JSON.stringify(extras || [])
    );
    return row?.quantity || 0;
  }, [cart]);

  const removeItem = useCallback((itemId: string, extras?: ExtraItem[]) => {
    setCart((prev) =>
      prev.filter(
        (row) =>
          !(row.item.id === itemId &&
            JSON.stringify(row.extras || []) === JSON.stringify(extras || []))
      )
    );
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number, extras?: ExtraItem[]) => {
    if (quantity <= 0) {
      removeItem(itemId, extras);
      return;
    }
    setCart((prev) =>
      prev.map((row) =>
        row.item.id === itemId &&
        JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
          ? { ...row, quantity }
          : row
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  useEffect(() => {
    if (cart.length === 0) return;
    triggerAnimation();
  }, [totalItems, triggerAnimation]);

  return (
    <CartContext.Provider value={{
      cart, total, totalItems, animate,
      addItem, addItems, incrementItem, decrementItem,
      getQuantity, removeItem, clearCart, updateQuantity
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
