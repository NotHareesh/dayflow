"use client";

import React, { useState } from "react";
import { VisualTimeline } from "@/components/today/VisualTimeline";
import { TaskListPane } from "@/components/today/TaskListPane";
import { FocusSummaryBar } from "@/components/today/FocusSummaryBar";
import { Clock, CheckSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TodayPage() {
  const [mobileTab, setMobileTab] = useState<"timeline" | "tasks">("timeline");

  return (
    <div className="space-y-6">
      {/* Mobile Segmented View Switcher */}
      <div className="md:hidden flex p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800">
        <button
          onClick={() => setMobileTab("timeline")}
          className={cn(
            "flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all",
            mobileTab === "timeline"
              ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-600 dark:text-slate-400"
          )}
        >
          <Clock className="w-4 h-4" />
          <span>Timeline View</span>
        </button>
        <button
          onClick={() => setMobileTab("tasks")}
          className={cn(
            "flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all",
            mobileTab === "tasks"
              ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-600 dark:text-slate-400"
          )}
        >
          <CheckSquare className="w-4 h-4" />
          <span>Tasks View</span>
        </button>
      </div>

      {/* Desktop / Tablet Two-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Visual Timeline Column (55-60% width) */}
        <div
          className={cn(
            "md:col-span-7 lg:col-span-7",
            mobileTab === "tasks" && "hidden md:block"
          )}
        >
          <VisualTimeline />
        </div>

        {/* Today Tasks Column (40-45% width) */}
        <div
          className={cn(
            "md:col-span-5 lg:col-span-5",
            mobileTab === "timeline" && "hidden md:block"
          )}
        >
          <TaskListPane />
        </div>
      </div>

      {/* Focus Summary Progress Bar */}
      <FocusSummaryBar />
    </div>
  );
}
