import { createContext, useContext, useEffect, useState } from "react";
import {
  getUser,
  saveUser,
  logout as clearSavedUser,
  updateUser as updateSavedUser,
} from "../utils/storage.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => getUser());

  const [theme, setTheme] = useState(
    () => localStorage.getItem("healthhive-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("healthhive-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }

  function login(userData) {
    saveUser(userData);
    setUser(userData);
  }

  function logout() {
    clearSavedUser();
    setUser(null);
  }

  function updateUserData(updates) {
    const updatedUser = updateSavedUser(updates);

    if (updatedUser) {
      setUser(updatedUser);
    }

    return updatedUser;
  }

  const value = {
    user,
    theme,
    toggleTheme,
    login,
    logout,
    updateUserData,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useAppContext must be used inside AppProvider"
    );
  }

  return context;
}
