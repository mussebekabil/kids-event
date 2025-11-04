import { create } from 'zustand';
import type { EventSearchParams } from '@kids-events/shared';

interface SearchState {
  params: EventSearchParams;
  setParams: (params: Partial<EventSearchParams>) => void;
  resetParams: () => void;
}

const defaultParams: EventSearchParams = {
  page: 1,
  limit: 20,
};

export const useSearchStore = create<SearchState>((set) => ({
  params: defaultParams,
  setParams: (newParams) =>
    set((state) => ({
      params: { ...state.params, ...newParams },
    })),
  resetParams: () => set({ params: defaultParams }),
}));
