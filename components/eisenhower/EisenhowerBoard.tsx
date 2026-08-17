"use client";

import React, { useState } from "react";
import { Task } from "@/features/tasks/types";
import { useTasks } from "@/stores/task-context";
import { CheckCircle2, Circle, Flame, Star, AlertCircle, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function EisenhowerBoard() {
  const { tasks, toggleTaskCompletion, updateTask, projects } = useTasks();
  const [mobileQuadrant, setMobileQuadrant] = useState<"all" | "q1" | "q2" | "q3" | "q4">("all");

  const q1Tasks = tasks.filter((t) => t.important && t.urgent && t.status !== "completed");
  const q2Tasks = tasks.filter((t) => t.important && !t.urgent && t.status !== "completed");
  const q3Tasks = tasks.filter((t) => !t.important && t.urgent && t.status !== "completed");
  const q4Tasks = tasks.filter((t) => !t.important && !t.urgent && t.status !== "completed");

  const handleMoveQuadrant = (taskId: string, targetImportant: boolean, targetUrgent: boolean) => {
    updateTask(taskId, { important: targetImportant, urgent: targetUrgent });
  };

  const renderTaskCard = (task: Task) => {
    const project = projects.find((p) => p.id === task.projectId);
    return (
      <div
        key={task.id}
        className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs hover:shadow-md transition-all group flex items-start justify-between gap-2"
      >
        <div className="flex items-start gap-2.5 min-w-0">
          <button
            onClick={() => toggleTaskCompletion(task.id)}
            className="mt-0.5 text-slate-400 hover:text-indigo-600 transition-colors"
          >
            <Circle className="w-4 h-4 stroke-[2]" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
              {task.title}
            </div>
            {project && (
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
                <span className="text-[10px] text-slate-500 font-medium">{project.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Quadrant Quick Shift Menu */}
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => handleMoveQuadrant(task.id, !task.important, task.urgent)}
            className={cn(
              "px-1.5 py-0.5 text-[10px] font-bold rounded-md transition-colors",
              task.important ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
            )}
            title="Toggle Important"
          >
            ★ Imp
          </button>
          <button
            onClick={() => handleMoveQuadrant(task.id, task.important, !task.urgent)}
            className={cn(
              "px-1.5 py-0.5 text-[10px] font-bold rounded-md transition-colors",
              task.urgent ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-500"
            )}
            title="Toggle Urgent"
          >
            🔥 Urg
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Mobile Quadrant Filter Switch */}
      <div className="md:hidden flex overflow-x-auto p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800 gap-1">
        {[
          { id: "all", label: "All Quadrants" },
          { id: "q1", label: "Q1: Do First" },
          { id: "q2", label: "Q2: Schedule" },
          { id: "q3", label: "Q3: Delegate" },
          { id: "q4", label: "Q4: Eliminate" },
        ].map((q) => (
          <button
            key={q.id}
            onClick={() => setMobileQuadrant(q.id as any)}
            className={cn(
              "px-3 py-1.5 text-xs font-bold rounded-xl whitespace-nowrap transition-all",
              mobileQuadrant === q.id
                ? "bg-white dark:bg-slate-900 text-indigo-600 shadow-xs"
                : "text-slate-600 dark:text-slate-400"
            )}
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* 2x2 Quadrant Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Quadrant 1: Important & Urgent */}
        {(mobileQuadrant === "all" || mobileQuadrant === "q1") && (
          <div className="bg-rose-50/60 dark:bg-rose-950/20 rounded-card border border-rose-200/80 dark:border-rose-900/50 p-5 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                  Do First (Important & Urgent)
                </h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-200/60 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
                {q1Tasks.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5">
              {q1Tasks.length === 0 ? (
                <div className="text-xs text-rose-600/70 py-8 text-center italic">
                  No critical urgent tasks right now.
                </div>
              ) : (
                q1Tasks.map(renderTaskCard)
              )}
            </div>
          </div>
        )}

        {/* Quadrant 2: Important & Not Urgent */}
        {(mobileQuadrant === "all" || mobileQuadrant === "q2") && (
          <div className="bg-indigo-50/60 dark:bg-indigo-950/20 rounded-card border border-indigo-200/80 dark:border-indigo-900/50 p-5 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-500" />
                <h3 className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
                  Schedule (Important & Not Urgent)
                </h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-200/60 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
                {q2Tasks.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5">
              {q2Tasks.length === 0 ? (
                <div className="text-xs text-indigo-600/70 py-8 text-center italic">
                  No scheduled strategic goals yet.
                </div>
              ) : (
                q2Tasks.map(renderTaskCard)
              )}
            </div>
          </div>
        )}

        {/* Quadrant 3: Not Important & Urgent */}
        {(mobileQuadrant === "all" || mobileQuadrant === "q3") && (
          <div className="bg-amber-50/60 dark:bg-amber-950/20 rounded-card border border-amber-200/80 dark:border-amber-900/50 p-5 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                  Delegate (Not Important & Urgent)
                </h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-200/60 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200">
                {q3Tasks.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5">
              {q3Tasks.length === 0 ? (
                <div className="text-xs text-amber-600/70 py-8 text-center italic">
                  No urgent interruptions listed.
                </div>
              ) : (
                q3Tasks.map(renderTaskCard)
              )}
            </div>
          </div>
        )}

        {/* Quadrant 4: Not Important & Not Urgent */}
        {(mobileQuadrant === "all" || mobileQuadrant === "q4") && (
          <div className="bg-slate-100/60 dark:bg-slate-800/40 rounded-card border border-slate-200 dark:border-slate-800 p-5 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-400" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Eliminate (Not Important & Not Urgent)
                </h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                {q4Tasks.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5">
              {q4Tasks.length === 0 ? (
                <div className="text-xs text-slate-400 py-8 text-center italic">
                  No low priority backlog items.
                </div>
              ) : (
                q4Tasks.map(renderTaskCard)
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
