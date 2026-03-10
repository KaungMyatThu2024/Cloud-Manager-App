import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Service to handle Firebase Authentication logic.
 * Wraps Firebase Auth functions and updates the global Zustand store.
 */
export const authService = {
    /**
     * Listen for authentication state changes and update the global store.
     * This is typically called at the root of the app.
     */
    initAuthObserver: () => {
        const { setUser, setLoading } = useAuthStore.getState();
        return onAuthStateChanged(auth, (user) => {
            setUser(user);
            setLoading(false);
        });
    },

    /**
     * Log in a user with email and password.
     */
    login: async (email: string, password: string) => {
        const { setLoading, setError } = useAuthStore.getState();
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
            setError(error.message || 'Login failed');
            throw error;
        }
    },

    /**
     * Register a new user with email and password.
     */
    register: async (email: string, password: string) => {
        const { setLoading, setError } = useAuthStore.getState();
        setLoading(true);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
            setError(error.message || 'Registration failed');
            throw error;
        }
    },

    /**
     * Log out the current user.
     */
    logout: async () => {
        const { logout } = useAuthStore.getState();
        try {
            await signOut(auth);
            logout();
        } catch (error: any) {
            console.error('Logout error:', error);
            throw error;
        }
    },
};
