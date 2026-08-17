"use client";

import React, { useState, useEffect } from "react";
import { Search, Plus, Play, Pause, Sparkles, Bell } from "lucide-react";
import { useUI } from "@/stores/ui-context";
import { useFocus } from "@/stores/focus-context";
import { formatTime } from "@/lib/utils";

export function TopBar() {
  const { setSearchOpen, setQuickAddOpen } = useUI();
  const { status, remainingSeconds, startTimer, pauseTimer } = useFocus();
  const [greeting, setGreeting] = useState("Good morning");
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: "long",
      day: "numeric",
      month: "long",
    };
    setFormattedDate(new Date().toLocaleDateString("en-US", dateOptions));
  }, []);

  return (
    <header className="h-16 px-4 md:px-8 flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-20">
      {/* Date & Greeting */}
      <div className="flex flex-col">
        <h1 className="text-base md:text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <span>{greeting}</span>
          <span className="hidden sm:inline-block">👋</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          {formattedDate || "Monday, 17 August"}
        </p>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Active Focus Mini-Widget */}
        {status !== "idle" && (
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-xs font-mono font-bold">{formatTime(remainingSeconds)}</span>
            {status === "running" ? (
              <button
                onClick={pauseTimer}
                className="p-1 rounded-full hover:bg-rose-200/60 text-rose-700 transition-colors"
                title="Pause timer"
              >
                <Pause className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : (
              <button
                onClick={startTimer}
                className="p-1 rounded-full hover:bg-rose-200/60 text-rose-700 transition-colors"
                title="Resume timer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>
            )}
          </div>
        )}

        {/* Global Search Button */}
        <button
          onClick={() => setSearchOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors"
        >
          <Search className="w-4 h-4" />
          <span className="hidden md:inline">Search...</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white dark:bg-slate-700 text-slate-400 border border-slate-200 dark:border-slate-600 shadow-2xs font-mono">
            /
          </kbd>
        </button>

        {/* Desktop Quick Add Button */}
        <button
          onClick={() => setQuickAddOpen(true)}
          className="hidden sm:flex items-center gap-1.5 py-1.5 px-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Quick Task</span>
        </button>

        {/* Notifications Icon */}
        <button className="p-2 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
        </button>

        {/* User Profile Avatar */}
        <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-400 flex items-center justify-center text-white font-bold text-xs shadow-sm ring-2 ring-white dark:ring-slate-800 cursor-pointer">
          JD
        </div>
      </div>
    </header>
  );
}
