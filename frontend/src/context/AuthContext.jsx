import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

// Configure axios defaults
axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

  // --- AXIOS INTERCEPTORS ---
  useEffect(() => {
    // Request interceptor: Attach token to headers
    const requestIntercept = axios.interceptors.request.use(
      (config) => {
        if (token && !config.headers.Authorization) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor: Handle 401 errors
    const responseIntercept = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config;
        
        // Skip refresh logic for login/refresh requests to prevent infinite loops
        if (prevRequest?.url?.includes("/refresh") || prevRequest?.url?.includes("/login")) {
          return Promise.reject(error);
        }

        if (error?.response?.status === 401 && !prevRequest?.sent) {
          prevRequest.sent = true;
          try {
            const res = await axios.post(`${API_URL}/refresh`);
            const newToken = res.data.token;
            
            localStorage.setItem("token", newToken);
            setToken(newToken);
            
            prevRequest.headers.Authorization = `Bearer ${newToken}`;
            return axios(prevRequest);
          } catch (refreshError) {
            // Refresh token expired or invalid
            logout();
            return Promise.reject(refreshError);
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(requestIntercept);
      axios.interceptors.response.eject(responseIntercept);
    };
  }, [token]);

  // --- SILENT REFRESH ON LOAD ---
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.post(`${API_URL}/refresh`);
        const newToken = res.data.token;
        setToken(newToken);
        localStorage.setItem("token", newToken);
        // Optional: Fetch user profile here if needed
        // const userRes = await axios.get(`${import.meta.env.VITE_API_URL}/auth/me`);
        // setUser(userRes.data);
      } catch (err) {
        console.log("No active session");
        localStorage.removeItem("token");
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login Function
  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUser(res.data);
      return { success: true };
    } catch (error) {
      console.error("Login Error:", error);
      throw error.response?.data?.message || "Login failed.";
    }
  };

  // Register Function
  const register = async (name, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/register`, { name, email, password });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUser(res.data);
      return { success: true };
    } catch (error) {
      console.error("Registration Error:", error);
      throw error.response?.data?.message || "Registration failed.";
    }
  };

  // Logout Function
  const logout = async () => {
    try {
      await axios.post(`${API_URL}/logout`);
    } catch (err) {
      console.error("Logout Error:", err);
    } finally {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
