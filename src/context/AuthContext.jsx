// Auth Context - Handles User, Owner, and Admin Session State & Switching

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS } from '../data/mockData';
import { ROLES } from '../constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Read initial user from localStorage or fallback to default Prayag Gohil (USER role)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('findmypg_user');
    return saved ? JSON.parse(saved) : MOCK_USERS[0];
  });

  const [role, setRole] = useState(currentUser?.role || ROLES.USER);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('findmypg_user', JSON.stringify(currentUser));
      setRole(currentUser.role);
    } else {
      localStorage.removeItem('findmypg_user');
    }
  }, [currentUser]);

  // Switch role (convenient developer & viva demo role toggle)
  const switchRole = (newRole) => {
    const matchedUser = MOCK_USERS.find((u) => u.role === newRole) || {
      id: `user-${Date.now()}`,
      name: `Demo ${newRole.charAt(0) + newRole.slice(1).toLowerCase()}`,
      email: `${newRole.toLowerCase()}@findmypg.com`,
      role: newRole,
      phone: '+91 98765 00000',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      joinedDate: '2026-01-01',
      status: 'Active'
    };
    setCurrentUser(matchedUser);
  };

  const login = (email, password, selectedRole = ROLES.USER) => {
    const found = MOCK_USERS.find((u) => u.email === email && u.role === selectedRole);
    if (found) {
      setCurrentUser(found);
      return { success: true, user: found };
    }
    // Mock successful login even for new credentials
    const newUser = {
      id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: selectedRole,
      phone: '+91 99999 88888',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      joinedDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const register = (userData) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '+91 90000 00000',
      role: userData.role || ROLES.USER,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      joinedDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedData) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role,
        switchRole,
        login,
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
