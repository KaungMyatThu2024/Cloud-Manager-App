import { create } from 'zustand';
import { User } from 'firebase/auth';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    setUser: (user: User | null) => void;
    setLoading: (isLoading: boolean) => void;
    setError: (error: string | null) => void;
    logout: () => void;
}

/**
 * Zustand store for managing global authentication state.
 * Handles user data, authentication status, and loading/error states.
 */
export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: true, // Initial loading state while checking for persistence
    error: null,
    setUser: (user) => set({
        user,
        isAuthenticated: !!user,
        isLoading: false,
        error: null
    }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error, isLoading: false }),
    logout: () => set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
    }),
}));
