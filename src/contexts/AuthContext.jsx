import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContextInstance";

import {
  getUserByEmail,
  getUserById,
  registerUser,
  checkUsername as checkUsernameApi
} from "../services/authApi";

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication
  const isAuthenticated = () => {
    return user !== null;
  };

  // Fetch current user after refresh
  const fetchCurrentUser = async () => {
    const id = localStorage.getItem("userId");

    if (!id) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const data = await getUserById(id);
      setUser(data);
    } catch {
      localStorage.removeItem("userId");
      setUser(null);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void fetchCurrentUser();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, []);

  // Login
  const login = async (credentials) => {

    const users = await getUserByEmail(credentials.email);

    if (users.length === 0) {
      throw new Error("User not found");
    }

    const foundUser = users[0];

    if (foundUser.password !== credentials.password) {
      throw new Error("Incorrect password");
    }

    localStorage.setItem("userId", foundUser.id);

    setUser(foundUser);

    return foundUser;
  };

  // Register
  const register = async (userData) => {

    const exists = await checkUsernameApi(userData.username);

    if (exists) {
      throw new Error("Username already exists");
    }

    const newUser = {
      ...userData,
      avatar: "",
      createdAt: new Date().toISOString()
    };

    const createdUser = await registerUser(newUser);

    localStorage.setItem("userId", createdUser.id);

    setUser(createdUser);

    return createdUser;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername: checkUsernameApi
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};