import { useState } from 'react';
import { AuthContext } from './contexts';
import api from '../utils/api';

const STORAGE_KEY = 'gaazo_user';

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [userInfo, setUserInfo] = useState(readStoredUser);

  const persistUser = (user) => {
    setUserInfo(user);
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const login = async (email, password) => {
    const { data } = await api.post('/users/login', { email, password });
    persistUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/users', { name, email, password });
    persistUser(data);
    return data;
  };

  const demoLogin = async () => {
    const { data } = await api.post('/users/demo');
    persistUser(data);
    return data;
  };

  const updateProfile = async (payload) => {
    const { data } = await api.put('/users/profile', payload);
    persistUser(data);
    return data;
  };

  const logout = async () => {
    try {
      await api.post('/users/logout');
    } finally {
      persistUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ userInfo, login, register, demoLogin, updateProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
