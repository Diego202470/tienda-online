import { create } from "zustand";

export const useCartStore = create((set: any) => ({
  cart: [],

  add: (product: any) =>
    set((state: any) => ({
      cart: [...state.cart, { ...product, cantidad: 1 }],
    })),

  remove: (id: number) =>
    set((state: any) => ({
      cart: state.cart.filter((p: any) => p.id !== id),
    })),

  clear: () => set({ cart: [] }),
}));
