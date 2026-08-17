"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, AlertCircle, Plus, Calendar, Tag, ChevronDown, ChevronRight, Play } from "lucide-react";
import { useTasks } from "@/stores/task-context";
import { useFocus } from "@/stores/focus-context";
import { useUI } from "@/stores/ui-context";
import { DependencyModal } from "./DependencyModal";
import { cn } from "@/lib/utils";

export function TaskListPane() {
  const { tasks, projects, toggleTaskCompletion, updateTask, toggleSubtask, addTimeBlock } = useTasks();
  const { attachTask, setIsFullscreenOpen, startTimer } = useFocus();
  const { setQuickAddOpen } = useUI();

  const [expandedTaskId, setExpandedTaskId] = useState<string | null>("task-1");
  const [dependencyModalOpen, setDependencyModalOpen] = useState(false);
  const [pendingBlockedTaskId, setPendingBlockedTaskId] = useState<string | null>(null);
  const [blockingTaskNames, setBlockingTaskNames] = useState<string[]>([]);

  const handleToggleCompletion = (taskId: string) => {
    const res = toggleTaskCompletion(taskId);
    if (res.blocked && res.blockingTaskNames) {
      setPendingBlockedTaskId(taskId);
      setBlockingTaskNames(res.blockingTaskNames);
      setDependencyModalOpen(true);
    }
  };

  const handleForceComplete = () => {
    if (pendingBlockedTaskId) {
      updateTask(pendingBlockedTaskId, {
        status: "completed",
        completedAt: new Date().toISOString(),
        progress: 100,
      });
    }
    setDependencyModalOpen(false);
    setPendingBlockedTaskId(null);
  };

  const handleStartFocusOnTask = (taskId: string, projectId?: string) => {
    attachTask(taskId, projectId || null);
    setIsFullscreenOpen(true);
    startTimer();
  };

  const handleScheduleTaskOnTimeline = (taskId: string, title: string, color?: string) => {
    const todayStr = new Date().toISOString().split("T")[0];
    addTimeBlock({
      taskId,
      title,
      startsAt: `${todayStr}T15:00:00`,
      endsAt: `${todayStr}T16:00:00`,
      source: "task",
      color: color || "#6366f1",
    });
  };

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex flex-col h-[700px]">
      <div className="flex items-center justify-between mb-4 border-b border-slate-200/60 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Today&apos;s Tasks</h2>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => setQuickAddOpen(true)}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {tasks.map((task) => {
          const project = projects.find((p) => p.id === task.projectId);
          const isCompleted = task.status === "completed";
          const isExpanded = expandedTaskId === task.id;

          return (
            <div
              key={task.id}
              className={cn(
                "rounded-2xl border p-3.5 transition-all duration-200",
                isCompleted
                  ? "bg-slate-50/70 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800/50 opacity-75"
                  : "bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/70 shadow-xs hover:shadow-md"
              )}
            >
              {/* Task Header Row */}
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleToggleCompletion(task.id)}
                  className="mt-0.5 text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                  ) : (
                    <Circle className="w-5 h-5 stroke-[2]" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                      className={cn(
                        "text-sm font-semibold cursor-pointer truncate hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors",
                        isCompleted ? "line-through text-slate-400" : "text-slate-900 dark:text-white"
                      )}
                    >
                      {task.title}
                    </span>

                    {/* Priority & Project Indicator */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project && (
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: project.color }}
                          title={project.name}
                        />
                      )}
                      {task.priority === "high" && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950 text-rose-600">
                          HIGH
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {project && <span className="font-medium text-slate-600 dark:text-slate-400">{project.name}</span>}
                    {task.estimatedMinutes && (
                      <span>⏱️ {task.estimatedMinutes}m</span>
                    )}
                    {task.progress > 0 && task.progress < 100 && (
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                        {task.progress}%
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>

              {/* Expanded Details & Actions */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-3 animate-in fade-in duration-150">
                  {task.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {task.description}
                    </p>
                  )}

                  {/* Subtasks List */}
                  {task.subtasks && task.subtasks.length > 0 && (
                    <div className="space-y-1.5 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Subtasks ({task.subtasks.filter((st) => st.completed).length}/
                        {task.subtasks.length})
                      </div>
                      {task.subtasks.map((subtask) => (
                        <div
                          key={subtask.id}
                          onClick={() => toggleSubtask(task.id, subtask.id)}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer hover:text-indigo-600"
                        >
                          <input
                            type="checkbox"
                            checked={subtask.completed}
                            onChange={() => {}}
                            className="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                          <span className={subtask.completed ? "line-through text-slate-400" : ""}>
                            {subtask.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() =>
                        handleScheduleTaskOnTimeline(task.id, task.title, project?.color)
                      }
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 flex items-center gap-1"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Schedule Block</span>
                    </button>

                    <button
                      onClick={() => handleStartFocusOnTask(task.id, task.projectId)}
                      className="px-3 py-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Focus Now</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <DependencyModal
        isOpen={dependencyModalOpen}
        blockingTasks={blockingTaskNames}
        onClose={() => setDependencyModalOpen(false)}
        onForceComplete={handleForceComplete}
      />
    </div>
  );
}
