import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [activeRole, setActiveRole] = useState(() => {
    const saved = localStorage.getItem("activeRole");
    if (saved) return saved;
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        return u.role;
      } catch {
        return null;
      }
    }
    return null;
  });

  // sync activeRole if user changes and has no activeRole set
  useEffect(() => {
    if (user && !activeRole) {
      setActiveRole(user.role);
      localStorage.setItem("activeRole", user.role);
    }
  }, [user, activeRole]);

  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    setActiveRole(userData.role);
    localStorage.setItem("token", tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("activeRole", userData.role);
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));

    // Validate activeRole is still owned or fallback
    if (userData) {
      const owned = [userData.role, ...(userData.secondary_role ? [userData.secondary_role] : [])];
      if (!owned.includes(activeRole)) {
        setActiveRole(userData.role);
        localStorage.setItem("activeRole", userData.role);
      }
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setActiveRole(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("activeRole");
  };

  const switchActiveRole = (newRole) => {
    setActiveRole(newRole);
    localStorage.setItem("activeRole", newRole);
  };

  return (
    <AuthContext.Provider value={{ user, token, activeRole, login, logout, updateUser, switchActiveRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}