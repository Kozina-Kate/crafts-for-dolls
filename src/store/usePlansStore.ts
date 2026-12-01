import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface PlansState {
  craftIds: string[];
  toggle: (id: string) => void;
}

export const usePlansStore = create<PlansState>()(
  persist(
    (set) => ({
      craftIds: [],
      toggle: (id) =>
        set((state) => ({
          craftIds: state.craftIds.includes(id)
            ? state.craftIds.filter((savedId) => savedId !== id)
            : [...state.craftIds, id],
        })),
    }),
    {
      name: 'crafts-for-dolls-plans',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ craftIds }) => ({ craftIds }),
    },
  ),
);
