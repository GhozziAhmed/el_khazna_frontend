// src/api/authService.ts

import axiosInstance from './axiosInstance';
import type { User } from '../types/api';

// Type definition for the response body from /auth/me endpoint
interface MeResponse {
    user: User; // Your backend should return the user data here
}

// Type definition for the response body from login/register endpoints
interface AuthResponse {
    token: string;
    user: User; 
}

interface PasswordRecoveryResponse {
    message: string;
}

// Function to perform login
export const login = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/login', {
        email,
        password,
    });
    return response.data;
}

// Function to perform registration
export const register = async (username: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>('/auth/register', {
        username,
        email,
        password,
    });
    return response.data;
}

// Function to send password recovery email
export const forgotPassword = async (email: string): Promise<PasswordRecoveryResponse> => {
    const response = await axiosInstance.post<PasswordRecoveryResponse>('/auth/forgot-password', {
        email,
    });
    return response.data;
}

// Function to perform password reset with token
export const resetPassword = async (token: string, newPassword: string): Promise<PasswordRecoveryResponse> => {
    const response = await axiosInstance.post<PasswordRecoveryResponse>('/auth/reset-password', {
        token,
        newPassword,
    });
    return response.data;
}

/**
 * Attempts to fetch the authenticated user's profile.
 * Used at app startup to validate the stored JWT token.
 */
export const validateTokenAndFetchUser = async (): Promise<User | null> => {
  try {
    const response = await axiosInstance.get<MeResponse>('/auth/me');
    return response.data.user;
  } catch (error) {
    // The interceptor handles the 401 logout, 
    // but we return null here to signal the check failed.
    console.log(error);
    return null;
  }
};