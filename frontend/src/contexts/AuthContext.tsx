'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { AxiosResponse } from 'axios';

interface AuthContextType {
  user: any; // Replace 'any' with your User type
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/users/me')
        .then((response: AxiosResponse) => {
          setUser(response.data);
        })
        .catch(() => {
          localStorage.removeItem('token');
        });
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/users/login/access-token', new URLSearchParams({
        username: email,
        password: password,
      }));
      localStorage.setItem('token', response.data.access_token);
      const userResponse = await api.get('/users/me');
      setUser(userResponse.data);
      router.push('/dashboard');
    } catch (error) {
      console.error('Login failed', error);
    }
  };
  
  const register = async (name: string, email: string, password: string) => {
    try {
      await api.post('/users/', { full_name: name, email, password });
      router.push('/login');
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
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