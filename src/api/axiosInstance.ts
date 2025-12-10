// src/api/axiosInstance.ts

import axios, { type AxiosInstance } from 'axios';
import { useAuthStore } from '../stores/authStore'; // Import the store we just made

// Define the base URL for your backend API
const API_BASE_URL = 'http://localhost:5000/api'; // Adjust port if necessary

// 1. Create the base Axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Implement the Request Interceptor
// This runs before every request leaves the client
axiosInstance.interceptors.request.use(
  (config) => {
    // We access the store state directly without being inside a React component
    const token = useAuthStore.getState().token;

    // If a token exists, attach it to the Authorization header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Handle request setup errors here
    return Promise.reject(error);
  }
);

// 3. (Optional but Recommended) Implement a Response Interceptor
// This can handle common errors like 401 Unauthorized globally
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Check for a 401 Unauthorized status
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized (401) response received. Logging out.');
      // If the backend says the token is invalid/expired, force a logout
      useAuthStore.getState().logout();
      // Optionally redirect to login page here (e.g., using a router history object)
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;