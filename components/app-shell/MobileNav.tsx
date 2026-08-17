"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, CheckSquare, Calendar as CalendarIcon, Timer, BarChart3, Plus } from "lucide-react";
import { useUI } from "@/stores/ui-context";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const { setQuickAddOpen } = useUI();

  const items = [
    { label: "Today", icon: Sun, href: "/today" },
    { label: "Tasks", icon: CheckSquare, href: "/tasks" },
    { label: "Calendar", icon: CalendarIcon, href: "/calendar" },
    { label: "Focus", icon: Timer, href: "/focus" },
    { label: "Insights", icon: BarChart3, href: "/insights" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40">
      {/* Floating Action Button */}
      <div className="flex justify-center -mb-5 pointer-events-none">
        <button
          onClick={() => setQuickAddOpen(true)}
          className="pointer-events-auto w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-xl shadow-indigo-500/40 flex items-center justify-center active:scale-95 transition-transform duration-200"
          aria-label="Add task"
        >
          <Plus className="w-7 h-7 stroke-[2.5]" />
        </button>
      </div>

      {/* Bottom Bar */}
      <nav className="glass-panel border-t border-slate-200/80 dark:border-slate-800 px-3 py-2 flex items-center justify-around shadow-lg pb-safe">
        {items.map((item, idx) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href);
          const Icon = item.icon;

          // Gap in middle for floating button
          if (idx === 2) {
            return (
              <React.Fragment key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-[11px] font-medium transition-colors",
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400 font-bold"
                      : "text-slate-500 dark:text-slate-400"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
                  <span>{item.label}</span>
                </Link>
                {/* Spacer for FAB */}
                <div className="w-10" />
              </React.Fragment>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-[11px] font-medium transition-colors",
                isActive
                  ? "text-indigo-600 dark:text-indigo-400 font-bold"
                  : "text-slate-500 dark:text-slate-400"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
