import { createContext, useContext, useEffect, useState } from "react";
import apiClient from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("tracechain_user");
    const token = localStorage.getItem("tracechain_token");

    async function loadSession() {
      if (!savedUser || !token) {
        setReady(true);
        return;
      }

      try {
        const response = await apiClient.get("/api/auth/me");
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem("tracechain_user");
        localStorage.removeItem("tracechain_token");
      } finally {
        setReady(true);
      }
    }

    loadSession();
  }, []);

  const login = (nextUser, token) => {
    localStorage.setItem("tracechain_user", JSON.stringify(nextUser));
    localStorage.setItem("tracechain_token", token);
    setUser(nextUser);
  };

  const logout = () => {
    localStorage.removeItem("tracechain_user");
    localStorage.removeItem("tracechain_token");
    setUser(null);
  };

  const [lastBatchId, setLastBatchId] = useState("BATCH-DEMO-COFFEE-001");

  return (
    <AuthContext.Provider value={{ user, login, logout, ready, lastBatchId, setLastBatchId }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
