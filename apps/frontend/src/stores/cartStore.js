import { create } from 'zustand';
import { cartAPI } from '../services/api';

export const useCartStore = create((set) => ({
  cart: null,
  loading: false,

  fetchCart: async () => {
    set({ loading: true });
    try {
      const { data } = await cartAPI.get();
      set({ cart: data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  addItem: async (productId, quantity = 1) => {
    const { data } = await cartAPI.add(productId, quantity);
    set({ cart: data });
  },

  removeItem: async (productId) => {
    const { data } = await cartAPI.remove(productId);
    set({ cart: data });
  },

  clearCart: async () => {
    await cartAPI.clear();
    set({ cart: { items: [] } });
  },
}));
