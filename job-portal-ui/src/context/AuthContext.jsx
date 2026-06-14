import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    token: localStorage.getItem('token') || null,
    role: localStorage.getItem('role') || null,
    userId: localStorage.getItem('userId') ? parseInt(localStorage.getItem('userId')) : null,
    userEmail: localStorage.getItem('userEmail') || null,
    userName: localStorage.getItem('userName') || null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authState.token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${authState.token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
    setLoading(false);
  }, [authState.token]);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token, role, userId } = response.data;
      
      // Store in LocalStorage
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('userId', userId.toString());
      localStorage.setItem('userEmail', email);

      // We don't have the user's name immediately in the response, but we can fetch/extract it later.
      // For now, let's initialize state
      setAuthState({
        token,
        role,
        userId,
        userEmail: email,
        userName: '', // will be set when profile is loaded
      });

      return { success: true, role };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Invalid email or password' 
      };
    }
  };

  const signup = async (name, email, password, role) => {
    try {
      // Create user
      const response = await axios.post('/api/users/signup', {
        name,
        email,
        password,
        role: role.toUpperCase(), // STUDENT or COMPANY
      });

      return { success: true, message: response.data };
    } catch (error) {
      console.error('Signup error:', error);
      return { 
        success: false, 
        message: error.response?.data || 'Registration failed. Email might already exist.' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');

    setAuthState({
      token: null,
      role: null,
      userId: null,
      userEmail: null,
      userName: null,
    });
  };

  const updateUserNameState = (name) => {
    localStorage.setItem('userName', name);
    setAuthState(prev => ({ ...prev, userName: name }));
  };

  return (
    <AuthContext.Provider value={{ authState, loading, login, signup, logout, updateUserNameState }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
