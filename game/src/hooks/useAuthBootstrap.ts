import { useEffect, useState } from "react";

import { authApi, AuthError } from "@/services/authApi";
import { useAuthStore } from "@/stores/authStore";

export const useAuthBootstrap = () => {
  const [isBootstrapping, setIsBootstrapping] = useState(
    () => useAuthStore.getState().token !== null,
  );

  useEffect(() => {
    const token = useAuthStore.getState().token;
    if (!token) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsBootstrapping(false);
      return;
    }

    authApi
      .me(token)
      .then(({ username }) => {
        useAuthStore.getState().setSession(token, username);
      })
      .catch((error) => {
        if (error instanceof AuthError && error.status === 401) {
          useAuthStore.getState().clearSession();
        }
      })
      .finally(() => {
        setIsBootstrapping(false);
      });
  }, []);

  return { isBootstrapping };
};
