import { writable } from "svelte/store";
import type { User } from "../../domain/entities/User";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

function createAuthStore() {
  const { subscribe, set, update } = writable<AuthState>(initialState);

  return {
    subscribe,
    setLoading: (isLoading: boolean) => update((state) => ({ ...state, isLoading })),
    setUser: (user: User | null) =>
      update((state) => ({
        ...state,
        user,
        isAuthenticated: !!user,
        isLoading: false,
        error: null,
      })),
    setError: (error: string | null) =>
      update((state) => ({ ...state, error, isLoading: false })),
    logout: () => set(initialState),
  };
}

export const authStore = createAuthStore();
export type AuthStore = typeof authStore;
