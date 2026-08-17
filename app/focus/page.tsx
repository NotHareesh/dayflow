"use client";

import React, { useState } from "react";
import { Timer, Play, Pause, CheckCircle2, Flame, Maximize2, Sparkles } from "lucide-react";
import { useFocus } from "@/stores/focus-context";
import { useTasks } from "@/stores/task-context";
import { FullscreenFocus } from "@/components/focus/FullscreenFocus";
import { FocusMode } from "@/features/tasks/types";
import { formatTime, formatDateString } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function FocusPage() {
  const {
    status,
    remainingSeconds,
    plannedMinutes,
    focusMode,
    selectedTaskId,
    completedSessions,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    attachTask,
    setIsFullscreenOpen,
  } = useFocus();

  const { tasks, projects } = useTasks();
  const [customMinutesInput, setCustomMinutesInput] = useState<number>(30);

  const handleSelectPreset = (mode: FocusMode, mins: number) => {
    resetTimer(mins, mode);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Focus & Pomodoro Studio
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Train your deep work concentration with timestamp-accurate timing
          </p>
        </div>

        <button
          onClick={() => setIsFullscreenOpen(true)}
          className="py-2 px-4 rounded-2xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
        >
          <Maximize2 className="w-4 h-4" />
          <span>Full Screen</span>
        </button>
      </div>

      {/* Main Timer Control Card */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-8 shadow-sm text-center flex flex-col items-center space-y-6">
        {/* Preset Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800">
          <button
            onClick={() => handleSelectPreset("standard", 25)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              focusMode === "standard"
                ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            )}
          >
            Standard (25m)
          </button>
          <button
            onClick={() => handleSelectPreset("preset_50_10", 50)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              focusMode === "preset_50_10"
                ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            )}
          >
            Deep Sprint (50m)
          </button>
          <button
            onClick={() => handleSelectPreset("preset_90_15", 90)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              focusMode === "preset_90_15"
                ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            )}
          >
            Ultradian (90m)
          </button>
        </div>

        {/* Big Digital Timer Display */}
        <div className="py-6">
          <div className="text-6xl md:text-8xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white">
            {formatTime(remainingSeconds)}
          </div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">
            Status: {status}
          </div>
        </div>

        {/* Task Attachment Selector */}
        <div className="w-full max-w-md bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-left space-y-2">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block">
            Attach Session to Task:
          </label>
          <select
            value={selectedTaskId || ""}
            onChange={(e) => {
              const tid = e.target.value || null;
              const foundTask = tasks.find((t) => t.id === tid);
              attachTask(tid, foundTask?.projectId);
            }}
            className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-semibold text-slate-900 dark:text-white cursor-pointer"
          >
            <option value="">-- No specific task (General focus) --</option>
            {tasks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex items-center gap-4 pt-2">
          {status === "idle" && (
            <button
              onClick={startTimer}
              className="py-3.5 px-8 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-sm shadow-lg shadow-rose-500/25 flex items-center gap-2 active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start Focus</span>
            </button>
          )}

          {status === "running" && (
            <button
              onClick={pauseTimer}
              className="py-3.5 px-8 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-lg shadow-amber-500/25 flex items-center gap-2 active:scale-95 transition-all"
            >
              <Pause className="w-5 h-5 fill-current" />
              <span>Pause</span>
            </button>
          )}

          {status === "paused" && (
            <button
              onClick={resumeTimer}
              className="py-3.5 px-8 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Resume</span>
            </button>
          )}
        </div>
      </div>

      {/* Completed Sessions Log */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>Recent Focus Log ({completedSessions.length})</span>
          </h2>
        </div>

        <div className="space-y-2.5">
          {completedSessions.length === 0 ? (
            <div className="text-center py-6 text-slate-400 text-xs italic">
              No sessions completed today yet.
            </div>
          ) : (
            completedSessions.map((session) => {
              const task = tasks.find((t) => t.id === session.taskId);
              const project = projects.find((p) => p.id === session.projectId);

              return (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs font-medium"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {task ? task.title : "Unassigned Focus"}
                      </div>
                      {project && (
                        <span className="text-[10px] text-slate-500 font-semibold">
                          {project.name}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 font-mono font-bold text-slate-700 dark:text-slate-300">
                    <span>{Math.round(session.actualSeconds / 60)} mins</span>
                    <span className="text-emerald-600 dark:text-emerald-400">✓ Completed</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <FullscreenFocus />
    </div>
  );
}
