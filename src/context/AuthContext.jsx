import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [userRole, setUserRole] = useState("guest"); // 'guest' | 'client' | 'admin'
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const loginAs = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUserRole("guest");
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        userRole,
        isLoggedIn,
        loginAs,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
