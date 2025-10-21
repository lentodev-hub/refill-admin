// lib/contexts/auth-context.tsx
"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  adminLogin,
  verifyAuth,
  type AdminUser,
  type LoginResponse,
} from "@/lib/api/auth";

interface AuthContextType {
  user: AdminUser | null;
  token: string | null;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Since we're not using localStorage, we'll check if there's any existing state
        // and verify it with the backend on initial load
        if (token && user) {
          try {
            // Verify the existing token with the backend
            await verifyAuth(token);
            // Token is still valid, keep the current state
          } catch (error) {
            console.error("Token verification failed:", error);
            // Clear invalid auth data
            setToken(null);
            setUser(null);
          }
        } else {
          // No existing auth data in state
          setToken(null);
          setUser(null);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []); // Empty dependency array since we only want this to run once on mount

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);

      const result: LoginResponse = await adminLogin(email, password);

      if (result.success) {
        // Store auth data in state only
        setToken(result.token);
        setUser(result.user);

        return { success: true, message: result.message };
      } else {
        return { success: false, message: result.message };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Login failed. Please try again.",
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    router.push("/login");
  };

  const value = {
    user,
    token,
    login,
    logout,
    isLoading,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
