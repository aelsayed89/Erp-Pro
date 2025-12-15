"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  UserID: number;
  Name: string;
  GroupID: number;
  Username: string;
  Email: string;
  Telephone: string;
  Mobile: string;
  IsAdmin: number;
  IsDesigner: number;
  UseProcedureLog: number;
}

interface MenuItem {
  ParentID: number;
  ModelID: number;
  ModelName: string;
  Sequence: number;
}

interface UserContextType {
  user: User | null;
  menu: MenuItem[];
  setUser: (user: User | null) => void;
  setMenu: (menu: MenuItem[]) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [menu, setMenuState] = useState<MenuItem[]>([]);

  useEffect(() => {
    // Load user data from localStorage on mount
    const userData = localStorage.getItem("user");
    const menuData = localStorage.getItem("menu");

    if (userData) {
      setUserState(JSON.parse(userData));
    }

    if (menuData) {
      setMenuState(JSON.parse(menuData));
    }
  }, []);

  const setUser = (user: User | null) => {
    setUserState(user);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  };

  const setMenu = (menu: MenuItem[]) => {
    setMenuState(menu);
    if (menu) {
      localStorage.setItem("menu", JSON.stringify(menu));
    } else {
      localStorage.removeItem("menu");
    }
  };

  const logout = () => {
    setUserState(null);
    setMenuState([]);
    localStorage.removeItem("user");
    localStorage.removeItem("menu");
  };

  return (
    <UserContext.Provider value={{ user, menu, setUser, setMenu, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

export type { User, MenuItem };
