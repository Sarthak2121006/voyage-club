import React, { createContext, useContext, useState, ReactNode } from "react";
import { Member, dummyMembers } from "@/data/siteData";

interface AuthState {
  isLoggedIn: boolean;
  isAdmin: boolean;
  currentMember: Member | null;
  members: Member[];
  login: (email: string, password: string) => boolean;
  adminLogin: (username: string, password: string) => boolean;
  logout: () => void;
  register: (member: Omit<Member, "id" | "points" | "bookings" | "joinDate">) => void;
  updateMembers: (members: Member[]) => void;
}

const AuthContext = createContext<AuthState | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentMember, setCurrentMember] = useState<Member | null>(null);
  const [members, setMembers] = useState<Member[]>(dummyMembers);

  const login = (email: string, _password: string) => {
    const member = members.find((m) => m.email === email);
    if (member) {
      setCurrentMember(member);
      setIsLoggedIn(true);
      setIsAdmin(false);
      return true;
    }
    return false;
  };

  const adminLogin = (username: string, password: string) => {
    if (username === "admin" && password === "admin123") {
      setIsAdmin(true);
      setIsLoggedIn(true);
      setCurrentMember(null);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    setCurrentMember(null);
  };

  const register = (data: Omit<Member, "id" | "points" | "bookings" | "joinDate">) => {
    const plan = data.membershipPlan;
    const points = plan === "platinum" ? 50000 : plan === "gold" ? 30000 : 15000;
    const newMember: Member = {
      ...data,
      id: `m${Date.now()}`,
      points,
      bookings: [],
      joinDate: new Date().toISOString().split("T")[0],
    };
    setMembers((prev) => [...prev, newMember]);
    setCurrentMember(newMember);
    setIsLoggedIn(true);
    setIsAdmin(false);
  };

  const updateMembers = (updated: Member[]) => {
    setMembers(updated);
    if (currentMember) {
      const refreshed = updated.find((m) => m.id === currentMember.id);
      if (refreshed) setCurrentMember(refreshed);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isAdmin, currentMember, members, login, adminLogin, logout, register, updateMembers }}>
      {children}
    </AuthContext.Provider>
  );
};
