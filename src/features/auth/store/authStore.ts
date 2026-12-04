import { create } from "zustand";
import type { AuthState } from "../types/auth.types";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  isLoading: true,

  setAuth: (session) => {
    set({ session: session, user: session?.user ?? null });
  },
  setLoading: (isLoading) => {
    set({ isLoading });
  },
  clearAuth: () => {
    set({ user: null, session: null, isLoading: false });
  },
}));
