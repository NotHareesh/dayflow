"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface UIContextType {
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isQuickAddOpen: boolean;
  setQuickAddOpen: (open: boolean) => void;
  activeMobileTab: string;
  setActiveMobileTab: (tab: string) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isQuickAddOpen, setQuickAddOpen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState("today");

  // Global keyboard shortcuts (N = quick add, / = search, Esc = close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setQuickAddOpen(true);
      } else if (e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setQuickAddOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <UIContext.Provider
      value={{
        isSidebarCollapsed,
        toggleSidebar: () => setIsSidebarCollapsed((prev) => !prev),
        isSearchOpen,
        setSearchOpen,
        isQuickAddOpen,
        setQuickAddOpen,
        activeMobileTab,
        setActiveMobileTab,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUI must be used within UIProvider");
  }
  return context;
}
