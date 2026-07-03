import { create } from "zustand";

export type AdminRole = "admin" | "staff";

export interface AdminSession {
  token: string;
  username: string;
  role: AdminRole;
  expiresAt: number;
}

interface AuthState {
  session: AdminSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  checkSession: () => void;
}

const STORAGE_KEY = "potrosa_admin_session";

export const useAuthStore = create<AuthState>((set, _get) => ({
  session: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (username: string, _password: string) => {
    set({ isLoading: true });
    try {
      // TODO: Replace with actual backend call via actor
      // For now, simulate a successful login for demo purposes
      // In production: const result = await actor.adminLogin(username, password);
      const mockSession: AdminSession = {
        token: `mock-token-${Date.now()}`,
        username,
        role: username === "admin" ? "admin" : "staff",
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockSession));
      set({ session: mockSession, isAuthenticated: true, isLoading: false });
    } catch {
      set({ isLoading: false });
      throw new Error("Invalid username or password");
    }
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ session: null, isAuthenticated: false });
  },

  checkSession: () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const session: AdminSession = JSON.parse(stored);
        if (session.expiresAt > Date.now()) {
          set({ session, isAuthenticated: true });
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  },
}));
