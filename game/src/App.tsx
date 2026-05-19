import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { useAuthBootstrap } from "@/hooks/useAuthBootstrap";

import { ProtectedRoute } from "./components/ProtectedRoute";
import { PublicOnlyRoute } from "./components/PublicOnlyRoute";
import GamePage from "./pages/game";
import LoginPage from "./pages/login";

import "./App.css";

const App = () => {
  const { isBootstrapping } = useAuthBootstrap();

  if (isBootstrapping) {
    return <div className="app" />;
  }

  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/game"
            element={
              <ProtectedRoute>
                <GamePage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
