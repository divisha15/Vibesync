import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("vibesync-user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo credentials check
    if (email === "demo@vibesync.com" && password === "demo123") {
      const userData = { email };
      setUser(userData);
      localStorage.setItem("vibesync-user", JSON.stringify(userData));
      return true;
    }
    // For other credentials, simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    const userData = { email };
    setUser(userData);
    localStorage.setItem("vibesync-user", JSON.stringify(userData));
    return true;
  };

  const signup = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    const userData = { email };
    setUser(userData);
    localStorage.setItem("vibesync-user", JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("vibesync-user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
