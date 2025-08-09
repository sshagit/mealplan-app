import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, apiCall } from '../services/api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing auth token on app start
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('authToken');
      const savedUser = localStorage.getItem('user');
      
      if (token && savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          // Verify token is still valid by fetching user profile
          const { data, error } = await apiCall(authAPI.getProfile, parsedUser.id);
          
          if (data && !error) {
            setUser(parsedUser);
          } else {
            // Token is invalid, clear storage
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
          }
        } catch (error) {
          console.error('Auth initialization error:', error);
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
        }
      }
      
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    try {
      setLoading(true);
      const { data, error } = await apiCall(authAPI.login, credentials);
      
      if (data && !error) {
        const { token, user: userData } = data;
        
        // Save to localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Update state
        setUser(userData);
        
        toast.success('Welcome back!');
        return { success: true };
      } else {
        toast.error(error.message || 'Login failed');
        return { success: false, error: error.message };
      }
    } catch (error) {
      toast.error('Login failed');
      return { success: false, error: 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      const { data, error } = await apiCall(authAPI.register, userData);
      
      if (data && !error) {
        const { token, user: newUser } = data;
        
        // Save to localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(newUser));
        
        // Update state
        setUser(newUser);
        
        toast.success('Account created successfully!');
        return { success: true };
      } else {
        toast.error(error.message || 'Registration failed');
        return { success: false, error: error.message };
      }
    } catch (error) {
      toast.error('Registration failed');
      return { success: false, error: 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const updatePreferences = async (preferences) => {
    try {
      const { data, error } = await apiCall(
        authAPI.updatePreferences, 
        user.id, 
        preferences
      );
      
      if (data && !error) {
        updateUser(data.user);
        toast.success('Preferences updated successfully!');
        return { success: true };
      } else {
        toast.error(error.message || 'Failed to update preferences');
        return { success: false, error: error.message };
      }
    } catch (error) {
      toast.error('Failed to update preferences');
      return { success: false, error: 'Failed to update preferences' };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    updatePreferences,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
