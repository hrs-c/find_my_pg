import React, { createContext, useContext, useState, useEffect } from 'react';
import { ROLES } from '../constants';
import apiClient from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Initialize to null so user goes to Home Page by default, not auto-logged in
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('findmypg_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [role, setRole] = useState(currentUser?.role || ROLES.USER);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('findmypg_user', JSON.stringify(currentUser));
      setRole(currentUser.role);
    } else {
      localStorage.removeItem('findmypg_user');
      setRole(ROLES.USER);
    }
  }, [currentUser]);

  const switchRole = (newRole) => {
    // For testing without logging out, just switch role
    if (currentUser) {
      setCurrentUser({ ...currentUser, role: newRole });
    }
  };

  const login = async (email, password, selectedRole = ROLES.USER) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const user = response.data;
      if (user.role !== selectedRole) {
        // Enforce role check if desired, or just override
        user.role = selectedRole;
      }
      setCurrentUser(user);
      return { success: true, user };
    } catch (error) {
      console.error("Login failed", error);
      return { success: false, message: error.response?.data?.message || 'Invalid login credentials' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await apiClient.post('/auth/register', userData);
      const user = response.data;
      setCurrentUser(user);
      return { success: true, user };
    } catch (error) {
      console.error("Registration failed", error);
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  const loginWithGoogle = async (token, selectedRole = ROLES.USER) => {
    try {
      const response = await apiClient.post('/auth/google', { token, role: selectedRole });
      const user = response.data;
      setCurrentUser(user);
      return user;
    } catch (error) {
      console.error("Google login failed", error);
      throw error;
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = async (updatedData) => {
    if (!currentUser) return;
    try {
      const response = await apiClient.put(`/users/${currentUser.id}`, updatedData);
      setCurrentUser((prev) => ({ ...prev, ...response.data }));
    } catch (error) {
      console.error("Failed to update profile", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role,
        switchRole,
        login,
        loginWithGoogle,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!currentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
