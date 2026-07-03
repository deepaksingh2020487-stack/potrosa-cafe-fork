import { useAuthStore } from "@/store/authStore";
import { useCallback } from "react";

export function useAuth() {
  const { session, isAuthenticated, login, logout, isLoading } = useAuthStore();

  const handleLogin = useCallback(
    async (username: string, password: string) => {
      await login(username, password);
    },
    [login],
  );

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  return {
    session,
    isAuthenticated,
    isLoading,
    login: handleLogin,
    logout: handleLogout,
    role: session?.role,
  };
}
