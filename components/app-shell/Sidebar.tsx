"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  CheckSquare,
  Calendar as CalendarIcon,
  Timer,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  Flame,
  Sparkles,
} from "lucide-react";
import { useUI } from "@/stores/ui-context";
import { useTasks } from "@/stores/task-context";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const { isSidebarCollapsed, toggleSidebar, setQuickAddOpen } = useUI();
  const { projects } = useTasks();

  const navItems = [
    { label: "Today", icon: Sun, href: "/today", badgeColor: "bg-amber-500" },
    { label: "Tasks", icon: CheckSquare, href: "/tasks", badgeColor: "bg-indigo-500" },
    { label: "Calendar", icon: CalendarIcon, href: "/calendar", badgeColor: "bg-blue-500" },
    { label: "Focus", icon: Timer, href: "/focus", badgeColor: "bg-rose-500" },
    { label: "Insights", icon: BarChart3, href: "/insights", badgeColor: "bg-emerald-500" },
  ];

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl transition-all duration-300 z-30 h-screen sticky top-0",
        isSidebarCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800">
        {!isSidebarCollapsed && (
          <Link href="/today" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                Dayflow
              </span>
              <span className="text-[10px] uppercase font-semibold text-indigo-600 dark:text-indigo-400 block -mt-1 tracking-wider">
                Pro
              </span>
            </div>
          </Link>
        )}
        {isSidebarCollapsed && (
          <div className="mx-auto w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center text-white shadow-md">
            <Sparkles className="w-5 h-5" />
          </div>
        )}

        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Quick Add Action */}
      <div className="p-3">
        <button
          onClick={() => setQuickAddOpen(true)}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/25 active:scale-[0.98] transition-all duration-200",
            isSidebarCollapsed && "px-0"
          )}
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          {!isSidebarCollapsed && <span>New Task</span>}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-2 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-3 rounded-2xl font-medium text-sm transition-all duration-200 group relative",
                isActive
                  ? "bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 font-semibold shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5 transition-transform duration-200 group-hover:scale-110",
                  isActive ? "text-indigo-600 dark:text-indigo-400 stroke-[2.2]" : "text-slate-400"
                )}
              />
              {!isSidebarCollapsed && <span className="flex-1">{item.label}</span>}
              {!isSidebarCollapsed && isActive && (
                <div className={cn("w-2 h-2 rounded-full", item.badgeColor)} />
              )}
            </Link>
          );
        })}

        {/* Projects Section */}
        {!isSidebarCollapsed && (
          <div className="pt-6 pb-2">
            <div className="px-3 text-xs font-bold tracking-wider text-slate-400 uppercase mb-2">
              Projects
            </div>
            <div className="space-y-1">
              {projects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/tasks?project=${proj.id}`}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: proj.color }}
                  />
                  <span className="truncate">{proj.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Footer / Profile & Settings */}
      <div className="p-3 border-t border-slate-200/60 dark:border-slate-800 space-y-2">
        {/* Streak Counter */}
        {!isSidebarCollapsed && (
          <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-amber-800 dark:text-amber-300">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-semibold">5 Day Streak!</span>
            </div>
            <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-amber-200/60 dark:bg-amber-900/60">
              🔥
            </span>
          </div>
        )}

        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors",
            pathname === "/settings" && "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
          )}
        >
          <Settings className="w-5 h-5 text-slate-400" />
          {!isSidebarCollapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  );
}
