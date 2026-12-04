import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  gemini_model_config: string | null;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isSessionReady: boolean;
  sessionRestoreError: boolean;
  setAuth: (user: User, accessToken: string) => void;
  clearAuth: () => void;
  setSessionReady: (ready: boolean) => void;
  setSessionRestoreError: (hasError: boolean) => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isSessionReady: false,
      sessionRestoreError: false,

      setAuth: (user, accessToken) =>
        set({
          user,
          accessToken,
          isAuthenticated: true,
          isSessionReady: true,
          sessionRestoreError: false,
        }),

      clearAuth: () =>
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          isSessionReady: true,
          sessionRestoreError: false,
        }),

      setSessionReady: (isSessionReady) => set({ isSessionReady }),
      setSessionRestoreError: (sessionRestoreError) => set({ sessionRestoreError }),

      updateUser: (updatedUser) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedUser } : null,
        })),
    }),
    {
      name: 'flowsync-auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
