import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, CartStore } from "@/types/cart";
import type { Product } from "@/types/product";

function clampQuantity(quantity: number, product: Product): number {
  return Math.min(Math.max(Math.floor(quantity), 1), product.stock);
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: clampQuantity(item.quantity + quantity, product) }
                  : item
              ),
            };
          }
          const newItem: CartItem = { product, quantity: clampQuantity(quantity, product) };
          return { items: [...state.items, newItem] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity < 1) {
            return { items: state.items.filter((item) => item.product.id !== productId) };
          }
          return {
            items: state.items.map((item) =>
              item.product.id === productId
                ? { ...item, quantity: clampQuantity(quantity, item.product) }
                : item
            ),
          };
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "rantech-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export const selectItemCount = (state: CartStore): number =>
  state.items.reduce((total, item) => total + item.quantity, 0);

export const selectSubtotal = (state: CartStore): number =>
  state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);

export const selectQuantityInCart =
  (productId: string) =>
  (state: CartStore): number =>
    state.items.find((item) => item.product.id === productId)?.quantity ?? 0;
