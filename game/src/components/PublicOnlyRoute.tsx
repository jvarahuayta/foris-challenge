import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuthStore } from "@/stores/authStore";

interface PublicOnlyRouteProps {
  children: ReactNode;
  redirectTo?: string;
}

export const PublicOnlyRoute = ({
  children,
  redirectTo = "/game",
}: PublicOnlyRouteProps) => {
  const token = useAuthStore((state) => state.token);

  if (token) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};
