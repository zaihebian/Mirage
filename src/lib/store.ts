"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "@/data/products";
import type { Currency } from "@/lib/currency";

export interface CartItem {
  productId: string;
  qty: number;
}

export interface OrderItem {
  productId: string;
  qty: number;
  unitPrice: number; // USD at time of purchase
}

export interface Order {
  id: string;
  number: string;
  items: OrderItem[];
  total: number; // USD
  createdAt: number;
}

interface StoreState {
  cart: CartItem[];
  orders: Order[];
  displayName: string;
  currency: Currency;
  addToCart: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (items: CartItem[]) => Order;
  setDisplayName: (name: string) => void;
  setCurrency: (currency: Currency) => void;
  clearAll: () => void;
}

function makeOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `VL-${stamp}-${rand}`;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      orders: [],
      displayName: "",
      currency: "USD",

      addToCart: (productId, qty = 1) =>
        set((s) => {
          const existing = s.cart.find((i) => i.productId === productId);
          if (existing) {
            return {
              cart: s.cart.map((i) =>
                i.productId === productId ? { ...i, qty: i.qty + qty } : i
              ),
            };
          }
          return { cart: [...s.cart, { productId, qty }] };
        }),

      setQty: (productId, qty) =>
        set((s) => ({
          cart:
            qty <= 0
              ? s.cart.filter((i) => i.productId !== productId)
              : s.cart.map((i) => (i.productId === productId ? { ...i, qty } : i)),
        })),

      removeFromCart: (productId) =>
        set((s) => ({ cart: s.cart.filter((i) => i.productId !== productId) })),

      clearCart: () => set({ cart: [] }),

      placeOrder: (items) => {
        const orderItems: OrderItem[] = items
          .map((i) => {
            const p = getProduct(i.productId);
            return p ? { productId: i.productId, qty: i.qty, unitPrice: p.price } : null;
          })
          .filter((i): i is OrderItem => i !== null);
        const total = orderItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
        const order: Order = {
          id: crypto.randomUUID(),
          number: makeOrderNumber(),
          items: orderItems,
          total,
          createdAt: Date.now(),
        };
        set((s) => ({ orders: [order, ...s.orders], cart: [] }));
        return order;
      },

      setDisplayName: (displayName) => set({ displayName }),
      setCurrency: (currency) => set({ currency }),
      clearAll: () => set({ cart: [], orders: [], displayName: "" }),
    }),
    { name: "virtual-luxury-store" }
  )
);

export function cartCount(cart: CartItem[]): number {
  return cart.reduce((n, i) => n + i.qty, 0);
}

export function cartTotal(cart: CartItem[]): number {
  return cart.reduce((sum, i) => {
    const p = getProduct(i.productId);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}
