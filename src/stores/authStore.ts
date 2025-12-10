// src/store/authStore.ts

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '../types/api'; // Import your IUser interface
 // Import your IUser interface

// 1. Define the State Interface
interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  // State for potential UI display (e.g., fetching user data)
  isInitializing: boolean; 
}

// 2. Define the Actions Interface
interface AuthActions {
  // Sets token and user data upon successful login
  login: (token: string, user: User) => void; 
  // Clears all state upon logout
  logout: () => void;
  // Updates user data after successful fetch
  setUser: (user: User) => void;
  // Used to manage initial load state
  setIsInitializing: (initializing: boolean) => void; 
}

// Combine State and Actions for the Store
export type AuthStore = AuthState & AuthActions;

// 3. Create the Zustand Store with Persist Middleware
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // Initial State
      token: null,
      user: null,
      isAuthenticated: false,
      isInitializing: true, // Start as true

      // Actions
      login: (token, user) => set({ 
        token, 
        user, 
        isAuthenticated: true,
        isInitializing: false
      }),
      
      logout: () => set({ 
        token: null, 
        user: null, 
        isAuthenticated: false,
        isInitializing: false
      }),
      
      setUser: (user) => set({ user }),

      setIsInitializing: (initializing) => set({ isInitializing: initializing }),
    }),
    {
      // Configuration for Persistence
      name: 'el-khazna-auth', // Key in localStorage
      storage: createJSONStorage(() => localStorage), // Use standard localStorage

      // IMPORTANT: Only persist the 'token' to localStorage. 
      // The 'user' and 'isAuthenticated' should be re-derived or fetched 
      // when the app loads (for security).
      partialize: (state) => ({ token: state.token }),
    }
  )
);