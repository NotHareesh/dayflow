"use client";

import React, { useState } from "react";
import { CheckSquare, LayoutGrid, Plus, Filter, Search, CheckCircle2, Circle, Trash2 } from "lucide-react";
import { useTasks } from "@/stores/task-context";
import { useUI } from "@/stores/ui-context";
import { EisenhowerBoard } from "@/components/eisenhower/EisenhowerBoard";
import { TaskStatus, PriorityLevel } from "@/features/tasks/types";
import { cn } from "@/lib/utils";

export default function TasksPage() {
  const { tasks, projects, toggleTaskCompletion, deleteTask } = useTasks();
  const { setQuickAddOpen } = useUI();

  const [viewMode, setViewMode] = useState<"list" | "eisenhower">("list");
  const [selectedProject, setSelectedProject] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");

  const filteredTasks = tasks.filter((t) => {
    if (selectedProject !== "all" && t.projectId !== selectedProject) return false;
    if (selectedStatus !== "all" && t.status !== selectedStatus) return false;
    if (selectedPriority !== "all" && t.priority !== selectedPriority) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Task Center
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Manage projects, priorities, and Eisenhower quadrants
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Switcher */}
          <div className="flex p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800">
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all",
                viewMode === "list"
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              )}
            >
              <CheckSquare className="w-4 h-4" />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode("eisenhower")}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all",
                viewMode === "eisenhower"
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              )}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Eisenhower</span>
            </button>
          </div>

          <button
            onClick={() => setQuickAddOpen(true)}
            className="py-2 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* List View Filters */}
      {viewMode === "list" && (
        <div className="flex flex-wrap items-center gap-3 p-3 rounded-card bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>

          {/* Project Filter */}
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none font-semibold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none font-semibold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Priority Filter */}
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border-none font-semibold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority ⚡</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
      )}

      {/* Content Rendering */}
      {viewMode === "eisenhower" ? (
        <EisenhowerBoard />
      ) : (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm italic">
              No tasks match your selected filter criteria.
            </div>
          ) : (
            filteredTasks.map((task) => {
              const project = projects.find((p) => p.id === task.projectId);
              const isCompleted = task.status === "completed";

              return (
                <div
                  key={task.id}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 group",
                    isCompleted
                      ? "bg-slate-50/70 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800/50 opacity-75"
                      : "bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/70 hover:shadow-md"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      onClick={() => toggleTaskCompletion(task.id)}
                      className="text-slate-400 hover:text-indigo-600 transition-colors"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="w-5 h-5 stroke-[2]" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <div
                        className={cn(
                          "text-sm font-semibold truncate",
                          isCompleted
                            ? "line-through text-slate-400"
                            : "text-slate-900 dark:text-white"
                        )}
                      >
                        {task.title}
                      </div>
                      {task.description && (
                        <p className="text-xs text-slate-500 line-clamp-1">{task.description}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {project && (
                      <span
                        className="px-2.5 py-1 text-xs font-semibold rounded-xl text-white shadow-2xs hidden sm:inline-block"
                        style={{ backgroundColor: project.color }}
                      >
                        {project.name}
                      </span>
                    )}

                    <span
                      className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-md uppercase",
                        task.priority === "high"
                          ? "bg-rose-100 text-rose-700"
                          : task.priority === "medium"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                      )}
                    >
                      {task.priority}
                    </span>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-1.5 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-rose-100 text-rose-500 transition-all"
                      title="Delete Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
