import { create } from 'zustand'
import type { ReturnToState } from './types'

export const useReturnTo = create<ReturnToState>()((set) => ({
  path: null,
  set: (path) => set({ path }),
  clear: () => set({ path: null }),
}))
