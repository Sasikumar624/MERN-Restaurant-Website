import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useCart = create(persist((set, get) => ({
  items: [],
  add: (item) => {
    const items = [...get().items]
    const idx = items.findIndex(i => i.id === item.id)
    if (idx >= 0) { items[idx].qty += 1; items[idx].subtotal = items[idx].qty * items[idx].price }
    else items.push({ ...item, qty: 1, subtotal: item.price })
    set({ items })
  },
  inc: (id) => set({ items: get().items.map(i => i.id === id ? { ...i, qty: i.qty + 1, subtotal: (i.qty + 1) * i.price } : i) }),
  dec: (id) => set({ items: get().items.flatMap(i => i.id === id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1, subtotal: (i.qty - 1) * i.price }] : []) : [i]) }),
  remove: (id) => set({ items: get().items.filter(i => i.id !== id) }),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((s, i) => s + i.subtotal, 0)
}), {
  name: 'cart-storage',
  storage: createJSONStorage(() => localStorage)
}))
