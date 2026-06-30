"use client";

import { useState, useEffect, useCallback } from "react";
import type { CartItem } from "@/types/cart";

const STORAGE_KEY = "dentalkart-cart";

type Listener = (items: CartItem[]) => void;

let cartState: CartItem[] = [];
let hydrated = false;
const listeners = new Set<Listener>();

function loadFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item.productId === "number" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function saveToStorage(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage full or unavailable
  }
}

function notifyListeners() {
  listeners.forEach((fn) => fn([...cartState]));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(cartState);

  useEffect(() => {
    listeners.add(setItems);

    if (!hydrated) {
      hydrated = true;
      cartState = loadFromStorage();
      notifyListeners();
    }

    return () => {
      listeners.delete(setItems);
    };
  }, []);

  const addItem = useCallback((productId: number) => {
    const existing = cartState.find((i) => i.productId === productId);
    if (existing) {
      cartState = cartState.map((i) =>
        i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
      );
    } else {
      cartState = [...cartState, { productId, quantity: 1 }];
    }
    saveToStorage(cartState);
    notifyListeners();
  }, []);

  const removeItem = useCallback((productId: number) => {
    cartState = cartState.filter((i) => i.productId !== productId);
    saveToStorage(cartState);
    notifyListeners();
  }, []);

  const increaseQuantity = useCallback((productId: number) => {
    cartState = cartState.map((i) =>
      i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
    );
    saveToStorage(cartState);
    notifyListeners();
  }, []);

  const decreaseQuantity = useCallback((productId: number) => {
    const existing = cartState.find((i) => i.productId === productId);
    if (!existing) return;
    if (existing.quantity <= 1) {
      cartState = cartState.filter((i) => i.productId !== productId);
    } else {
      cartState = cartState.map((i) =>
        i.productId === productId ? { ...i, quantity: i.quantity - 1 } : i
      );
    }
    saveToStorage(cartState);
    notifyListeners();
  }, []);

  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (quantity <= 0) {
        cartState = cartState.filter((i) => i.productId !== productId);
      } else {
        cartState = cartState.map((i) =>
          i.productId === productId ? { ...i, quantity } : i
        );
      }
      saveToStorage(cartState);
      notifyListeners();
    },
    []
  );

  const clearCart = useCallback(() => {
    cartState = [];
    saveToStorage(cartState);
    notifyListeners();
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return {
    items,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    clearCart,
    totalItems,
  };
}
