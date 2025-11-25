"use client"

import { createContext, useEffect, useState } from "react";
import type { IAuthContext, IUser } from "../types";


export const AuthContext = createContext<IAuthContext | null>(null);

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<IUser | null>(null);
  const login = (user: IUser) => {
    setUser(user);
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth-user");
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem("auth-user", JSON.stringify(user));
    } else {
      const storedUser = localStorage.getItem("auth-user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } 
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
