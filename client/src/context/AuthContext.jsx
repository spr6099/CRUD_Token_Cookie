import { createContext, useEffect, useState } from "react";
import { clearAccessToken, setAccessToken } from "../services/tokenService";
import api from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const restoreSession = async () => {
    try {
      const refreshRes = await api.post("/auth/refresh-token");
      setAccessToken(refreshRes.data.accessToken);
      const userRes = await api.get("/auth/me");
      setUser(userRes.data);
    } catch (error) {
      clearAccessToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    restoreSession();
  }, []);

  const hasRole = (role) => user?.role === role;

  const login = (data) => {
    setAccessToken(data.accessToken);
    setUser(data.user);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    clearAccessToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasRole, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
