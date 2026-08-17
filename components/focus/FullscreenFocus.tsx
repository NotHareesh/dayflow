"use client";

import React from "react";
import { X, Play, Pause, Square, CheckCircle, Sparkles, Volume2 } from "lucide-react";
import { useFocus } from "@/stores/focus-context";
import { useTasks } from "@/stores/task-context";
import { formatTime } from "@/lib/utils";

export function FullscreenFocus() {
  const {
    isFullscreenOpen,
    setIsFullscreenOpen,
    status,
    remainingSeconds,
    plannedMinutes,
    selectedTaskId,
    selectedProjectId,
    startTimer,
    pauseTimer,
    resumeTimer,
    completeTimer,
    abandonTimer,
  } = useFocus();

  const { tasks, projects } = useTasks();

  if (!isFullscreenOpen) return null;

  const currentTask = tasks.find((t) => t.id === selectedTaskId);
  const currentProject = projects.find((p) => p.id === selectedProjectId);

  const totalSeconds = plannedMinutes * 60;
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round(((totalSeconds - remainingSeconds) / totalSeconds) * 100))
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col items-center justify-between p-6 md:p-12 animate-in fade-in duration-300">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/40 via-purple-950/20 to-rose-950/40 pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-4xl flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wider uppercase text-rose-400">
              Deep Focus Zone
            </h2>
            <p className="text-xs text-slate-400">Distraction-free environment</p>
          </div>
        </div>

        <button
          onClick={() => setIsFullscreenOpen(false)}
          className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          title="Exit full-screen focus"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Center Main Focus Display */}
      <div className="flex flex-col items-center text-center max-w-2xl z-10 space-y-8 my-auto">
        {/* Project & Task Banner */}
        <div className="space-y-2">
          {currentProject && (
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md"
              style={{ backgroundColor: `${currentProject.color}30`, color: currentProject.color }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: currentProject.color }}
              />
              <span>{currentProject.name}</span>
            </div>
          )}

          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white line-clamp-2">
            {currentTask ? currentTask.title : "Unassigned Deep Work Session"}
          </h1>
        </div>

        {/* Circular Progress & Timer */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="stroke-slate-800"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="stroke-rose-500 transition-all duration-500"
              strokeWidth="10"
              strokeDasharray={700}
              strokeDashoffset={700 - (700 * progressPct) / 100}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <span className="text-5xl md:text-7xl font-extrabold font-mono tracking-tight text-white">
              {formatTime(remainingSeconds)}
            </span>
            <span className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">
              {status}
            </span>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-4">
          {status === "idle" && (
            <button
              onClick={startTimer}
              className="py-4 px-8 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-base shadow-xl shadow-rose-600/30 flex items-center gap-3 active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start Session</span>
            </button>
          )}

          {status === "running" && (
            <button
              onClick={pauseTimer}
              className="py-4 px-8 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-base shadow-xl shadow-amber-600/30 flex items-center gap-3 active:scale-95 transition-all"
            >
              <Pause className="w-5 h-5 fill-current" />
              <span>Pause</span>
            </button>
          )}

          {status === "paused" && (
            <button
              onClick={resumeTimer}
              className="py-4 px-8 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-xl shadow-emerald-600/30 flex items-center gap-3 active:scale-95 transition-all"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Resume</span>
            </button>
          )}

          {status !== "idle" && (
            <button
              onClick={completeTimer}
              className="py-4 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm flex items-center gap-2 transition-all"
            >
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span>Complete</span>
            </button>
          )}

          <button
            onClick={abandonTimer}
            className="py-4 px-4 rounded-2xl bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 font-semibold text-xs transition-all"
            title="Abandon Session"
          >
            <Square className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Footer Ambient Settings */}
      <div className="w-full max-w-4xl flex items-center justify-between text-xs text-slate-400 z-10">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-slate-500" />
          <span>Soft Rain Ambient Sound</span>
        </div>
        <span>Press Esc to exit</span>
      </div>
    </div>
  );
}
