// file\src\services\ApiHandlers.js
import axios from "axios";
import { API_CONFIG } from "./ApiConfig";

console.log("API_CONFIG.SIGNUP", API_CONFIG.SIGNUP);

// Create an Axios instance with the base URL from environment variables
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");
      // Only redirect if not already on auth pages
      if (!window.location.pathname.includes("/sign-")) {
        window.location.href = "/sign-in";
      }
    }
    return Promise.reject(error);
  }
);

// API handlers
export const AUTH_API = {
  SIGNUP: (userData) => api.post(API_CONFIG.SIGNUP, userData),
  LOGIN: (credentials) => api.post(API_CONFIG.LOGIN, credentials),
};

export default api;
