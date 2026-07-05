import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

/**
 * AuthProvider wraps the app and provides authentication state.
 * Uses mock authentication — ready to connect to a real backend.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({
      id: 'usr_001',
      username: 'AlexCoder',
      email,
      avatar: null,
      level: 12,
      xp: 4850,
    });
    setIsLoading(false);
    return { success: true };
  }, []);

  const register = useCallback(async (username, email, password) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setUser({
      id: 'usr_new',
      username,
      email,
      avatar: null,
      level: 1,
      xp: 0,
    });
    setIsLoading(false);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const forgotPassword = useCallback(async (email) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsLoading(false);
    return { success: true, message: 'Password reset link sent to your email.' };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
