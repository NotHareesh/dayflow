"use client";

import React from "react";
import { UIProvider } from "@/stores/ui-context";
import { TaskProvider } from "@/stores/task-context";
import { FocusProvider } from "@/stores/focus-context";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { MobileNav } from "./MobileNav";
import { QuickAddModal } from "./QuickAddModal";
import { SearchModal } from "./SearchModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <UIProvider>
      <TaskProvider>
        <FocusProvider>
          <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
            {/* Desktop / Tablet Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-8">
              <TopBar />
              <main className="flex-1 px-4 md:px-8 py-6 max-w-7xl w-full mx-auto">
                {children}
              </main>
            </div>

            {/* Mobile Navigation */}
            <MobileNav />

            {/* Global Modals */}
            <QuickAddModal />
            <SearchModal />
          </div>
        </FocusProvider>
      </TaskProvider>
    </UIProvider>
  );
}
