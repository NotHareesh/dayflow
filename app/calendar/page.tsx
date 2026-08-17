"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, ExternalLink, Globe } from "lucide-react";
import { useTasks } from "@/stores/task-context";
import { CalendarEvent } from "@/features/tasks/types";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
  const { timeBlocks, calendarEvents, tasks } = useTasks();
  const [viewMode, setViewMode] = useState<"day" | "week" | "month">("week");
  const [selectedDate, setSelectedDate] = useState(new Date());

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Visual Calendar
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Unified view of local time blocks, scheduled tasks, and Google Calendar events
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Switcher */}
          <div className="flex p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800">
            {(["day", "week", "month"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setViewMode(v)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all",
                  viewMode === v
                    ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-400"
                )}
              >
                {v} View
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Week Grid Display */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
        {/* Calendar Navigation Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/60 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              August 2026
            </h2>
            <div className="flex items-center gap-1">
              <button className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Calendar Source Legend */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span className="text-slate-600 dark:text-slate-400">Local Blocks</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-slate-600 dark:text-slate-400">Google Calendar</span>
            </div>
          </div>
        </div>

        {/* Week Column Header */}
        <div className="grid grid-cols-7 gap-3 mb-4">
          {daysOfWeek.map((day, idx) => (
            <div
              key={day}
              className={cn(
                "p-3 rounded-2xl text-center border transition-all",
                idx === 0
                  ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-bold"
                  : "bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              )}
            >
              <div className="text-[11px] uppercase tracking-wider">{day}</div>
              <div className="text-base font-extrabold mt-0.5">{17 + idx}</div>
            </div>
          ))}
        </div>

        {/* Schedule Cards Grid */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Today&apos;s Events & Time Blocks (Mon 17 Aug)
          </div>

          {/* Google Calendar Event Card */}
          {calendarEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/50 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>{evt.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                      Google Calendar
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">
                    13:00 – 14:00 • {evt.location || "Online"}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-blue-500 cursor-pointer hover:scale-110 transition-transform" />
            </div>
          ))}

          {/* Local Time Blocks */}
          {timeBlocks.map((block) => (
            <div
              key={block.id}
              className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/50 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-xs"
                  style={{ backgroundColor: block.color }}
                >
                  <CalendarIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span>{block.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200">
                      Dayflow Block
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">
                    {new Date(block.startsAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    –{" "}
                    {new Date(block.endsAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
