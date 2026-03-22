import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Medicine } from '@/types';

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (medicine: Medicine) => void;
  removeItem: (medicineId: string) => void;
  updateQuantity: (medicineId: string, quantity: number) => void;
  clearCart: () => void;
  totalPrice: () => number;
  totalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (medicine) =>
        set((state) => {
          const existing = state.items.find((i) => i.medicine.id === medicine.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.medicine.id === medicine.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { medicine, quantity: 1 }] };
        }),
      removeItem: (medicineId) =>
        set((state) => ({ items: state.items.filter((i) => i.medicine.id !== medicineId) })),
      updateQuantity: (medicineId, quantity) =>
        set((state) => ({
          items: quantity <= 0
            ? state.items.filter((i) => i.medicine.id !== medicineId)
            : state.items.map((i) =>
                i.medicine.id === medicineId ? { ...i, quantity } : i
              ),
        })),
      clearCart: () => set({ items: [] }),
      totalPrice: () => get().items.reduce((sum, i) => sum + i.medicine.price * i.quantity, 0),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'medcart-storage' }
  )
);
