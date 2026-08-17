"use client";

import React from "react";
import { Flame, Play, Target, CheckCircle2 } from "lucide-react";
import { useFocus } from "@/stores/focus-context";

export function FocusSummaryBar() {
  const { completedSessions, setIsFullscreenOpen, startTimer, status } = useFocus();

  const totalFocusedMinutes = Math.round(
    completedSessions.reduce((acc, s) => acc + s.actualSeconds, 0) / 60
  );
  const targetMinutes = 100; // 4 Pomodoros (100 mins target)
  const progressPct = Math.min(100, Math.round((totalFocusedMinutes / targetMinutes) * 100));

  const handleStartFocus = () => {
    setIsFullscreenOpen(true);
    if (status === "idle") {
      startTimer();
    }
  };

  return (
    <div className="glass-panel rounded-card p-5 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-rose-500/20 shrink-0">
          <Flame className="w-6 h-6 fill-current" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Daily Focus Goal</h3>
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {totalFocusedMinutes} / {targetMinutes} mins ({progressPct}%)
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full md:w-64 h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 mt-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto justify-end">
        <div className="text-right hidden sm:block">
          <div className="text-xs font-bold text-slate-900 dark:text-white">
            {completedSessions.length} Sessions Completed
          </div>
          <div className="text-[11px] text-slate-500">Keep up the deep work momentum!</div>
        </div>

        <button
          onClick={handleStartFocus}
          className="w-full sm:w-auto py-2.5 px-5 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start Pomodoro</span>
        </button>
      </div>
    </div>
  );
}
