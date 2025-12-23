import axios from "axios";

import { clearAccessToken, getAccessToken, setAccessToken } from "./tokenService";

// 🧠 WHY THIS IS CORRECT NOW

// ✔ Access token stored securely (memory)
// ✔ Refresh token handled by cookie
// ✔ Axios interceptor works
// ✔ Protected routes work
// ✔ Silent refresh works

const api = axios.create({
  baseURL: "http://localhost:3001",
  withCredentials: true,
});

/* Attach access token */

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* Silent refresh */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ❌ Do NOT retry refresh-token endpoint
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/refresh-token")
    ) {
      originalRequest._retry = true;

      try {
        const res = await api.post("/auth/refresh-token");
        setAccessToken(res.data.accessToken);

        originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        // refresh failed → logout
        clearAccessToken();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
