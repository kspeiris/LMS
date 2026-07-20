import { createContext, useContext, useMemo } from "react";
import { can as canFn } from "../permissions.js";

const AuthContext = createContext(null);

export function AuthProvider({ user, setUser, logout, children }) {
  const value = useMemo(
    () => ({
      user,
      role: user?.role || null,
      setUser,
      logout,
      isAuthed: !!user,
      can: (action) => canFn(user?.role || "", action),
    }),
    [user, setUser, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
