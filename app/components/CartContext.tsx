"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type CartItem = {
  id: string;
  storeId: string;
  storeName: string;
  name: string;
  image: string;
  occasion: string;
  price?: number;
};

export type UserSession = {
  id: string;
  name: string;
  email: string;
  phone: string;
  purchases?: Array<CartItem & { purchasedAt: string }>;
};

type CartContextType = {
  cartItems: CartItem[];
  isLoggedIn: boolean;
  user: UserSession | null;
  addToCart: (item: CartItem) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  clearCart: () => Promise<void>;
  checkoutCart: () => Promise<{ ok: boolean; message?: string; purchasedCount?: number; totalAmount?: number }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  cartCount: number;
  loading: boolean;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setCartItems(data.user?.cart || []);
      } else {
        setUser(null);
        setCartItems([]);
      }
    } catch {
      setUser(null);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const addToCart = useCallback(async (item: CartItem) => {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (res.ok) {
      const data = await res.json();
      setCartItems(data.cart);
    }
  }, []);

  const removeFromCart = useCallback(async (id: string) => {
    const res = await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      const data = await res.json();
      setCartItems(data.cart);
    }
  }, []);

  const clearCart = useCallback(async () => {
    const res = await fetch("/api/cart", { method: "PUT" });
    if (res.ok) setCartItems([]);
  }, []);

  const checkoutCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart/checkout", { method: "POST" });
      const data = await res.json();

      if (res.ok) {
        setCartItems(data.cart || []);
        await refreshUser();
        return {
          ok: true,
          message: data.message,
          purchasedCount: data.purchasedCount,
          totalAmount: data.totalAmount,
        };
      }

      return { ok: false, message: data.error || "Checkout failed" };
    } catch {
      return { ok: false, message: "Checkout failed" };
    }
  }, [refreshUser]);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setCartItems([]);
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isLoggedIn: !!user,
        user,
        addToCart,
        removeFromCart,
        clearCart,
        checkoutCart,
        logout,
        refreshUser,
        cartCount: cartItems.length,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
