"use client";

import React, { useState } from "react";
import { X, Calendar as CalendarIcon, Flag, Folder, Sparkles, AlertCircle } from "lucide-react";
import { useUI } from "@/stores/ui-context";
import { useTasks } from "@/stores/task-context";
import { PriorityLevel } from "@/features/tasks/types";
import { cn } from "@/lib/utils";

export function QuickAddModal() {
  const { isQuickAddOpen, setQuickAddOpen } = useUI();
  const { addTask, projects } = useTasks();

  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("proj-1");
  const [priority, setPriority] = useState<PriorityLevel>("medium");
  const [important, setImportant] = useState(false);
  const [urgent, setUrgent] = useState(false);
  const [estimatedMinutes, setEstimatedMinutes] = useState(25);
  const [showMore, setShowMore] = useState(false);

  if (!isQuickAddOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      projectId,
      priority,
      important,
      urgent,
      estimatedMinutes,
      status: "todo",
      progress: 0,
      dueDate: new Date().toISOString().split("T")[0],
    });

    setTitle("");
    setShowMore(false);
    setQuickAddOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-modal border border-slate-200 dark:border-slate-800 shadow-2xl p-6 relative">
        <button
          onClick={() => setQuickAddOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Quick Capture</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="What needs to be done? (Press Enter to save)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
            className="w-full px-4 py-3 text-base rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          />

          {/* Quick Selectors */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              {/* Project Select */}
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none font-semibold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    📁 {p.name}
                  </option>
                ))}
              </select>

              {/* Priority Select */}
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none font-semibold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="none">Priority: None</option>
                <option value="low">Priority: Low</option>
                <option value="medium">Priority: Medium</option>
                <option value="high">Priority: High ⚡</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setShowMore(!showMore)}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {showMore ? "Less options" : "+ More details"}
            </button>
          </div>

          {/* Expanded Options */}
          {showMore && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 space-y-3 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Eisenhower Flags
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setImportant(!important)}
                    className={cn(
                      "px-2.5 py-1 text-xs rounded-lg font-bold transition-colors",
                      important
                        ? "bg-amber-500 text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    ⭐ Important
                  </button>
                  <button
                    type="button"
                    onClick={() => setUrgent(!urgent)}
                    className={cn(
                      "px-2.5 py-1 text-xs rounded-lg font-bold transition-colors",
                      urgent
                        ? "bg-rose-500 text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                    )}
                  >
                    🔥 Urgent
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Estimated Focus Time
                </span>
                <select
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                  className="px-2.5 py-1 text-xs rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
                >
                  <option value={15}>15 mins</option>
                  <option value={25}>25 mins (1 Pomodoro)</option>
                  <option value={45}>45 mins</option>
                  <option value={60}>60 mins (2 Pomodoros)</option>
                  <option value={90}>90 mins</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setQuickAddOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded-xl shadow-md shadow-indigo-500/20 transition-all"
            >
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
