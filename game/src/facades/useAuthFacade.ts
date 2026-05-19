import { useCallback } from "react";

import useServiceCall from "@/hooks/useServiceCall";
import { authApi, type LoginRequest } from "@/services/authApi";
import { useAuthStore } from "@/stores/authStore";

export const useAuthFacade = () => {
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  const { call, isLoading, error, hasError } = useServiceCall(authApi.login);

  const login = useCallback(
    async (credentials: LoginRequest) => {
      const { token } = await call(credentials);
      setSession(token, credentials.username);
    },
    [call, setSession],
  );

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  return {
    token,
    username,
    isAuthenticated: token !== null,
    login,
    logout,
    isLoading,
    error,
    hasError,
  };
};
