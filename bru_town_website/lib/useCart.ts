"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CartItem, ExtraItem, MenuItem } from "@/types";

const STORAGE_KEY = "brutown_cart_v1";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [animate, setAnimate] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      setCart(JSON.parse(raw));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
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

  function triggerAnimation() {
    setAnimate((p) => p + 1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAnimate(0), 600);
  }

  function addItem(item: MenuItem, extras?: ExtraItem[]) {
    setCart((prev) => {
      const found = prev.find(
        (row) =>
          row.item.id === item.id &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
      );
      triggerAnimation();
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
  }

  function incrementItem(itemId: string, extras?: ExtraItem[], item?: MenuItem) {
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
        triggerAnimation();
        return [...prev, { item, quantity: 1, extras }];
      }
      return prev;
    });
  }

  function decrementItem(itemId: string, extras?: ExtraItem[]) {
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
  }

  function updateQuantity(itemId: string, quantity: number, extras?: ExtraItem[]) {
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
  }

  function getQuantity(itemId: string, extras?: ExtraItem[]) {
    const row = cart.find(
      (r) =>
        r.item.id === itemId &&
        JSON.stringify(r.extras || []) === JSON.stringify(extras || [])
    );
    return row?.quantity || 0;
  }

  function removeItem(itemId: string, extras?: ExtraItem[]) {
    setCart((prev) =>
      prev.filter(
        (row) =>
          !(row.item.id === itemId &&
            JSON.stringify(row.extras || []) === JSON.stringify(extras || []))
      )
    );
  }

  function addItems(item: MenuItem, quantity: number, extras?: ExtraItem[]) {
    setCart((prev) => {
      const found = prev.find(
        (row) =>
          row.item.id === item.id &&
          JSON.stringify(row.extras || []) === JSON.stringify(extras || [])
      );
      triggerAnimation();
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
  }

  function clearCart() {
    setCart([]);
  }

  return {
    cart,
    total,
    totalItems,
    animate,
    addItem,
    addItems,
    updateQuantity,
    incrementItem,
    decrementItem,
    getQuantity,
    removeItem,
    clearCart
  };
}
