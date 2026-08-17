"use client";

import React, { createContext, useContext, useState } from "react";
import { Task, Project, Tag, TimeBlock, CalendarEvent } from "@/features/tasks/types";
import {
  INITIAL_TASKS,
  INITIAL_PROJECTS,
  INITIAL_TAGS,
  INITIAL_TIME_BLOCKS,
  INITIAL_CALENDAR_EVENTS,
} from "@/features/tasks/mock-data";

interface TaskContextType {
  tasks: Task[];
  projects: Project[];
  tags: Tag[];
  timeBlocks: TimeBlock[];
  calendarEvents: CalendarEvent[];
  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskCompletion: (id: string) => { blocked: boolean; blockingTaskNames?: string[] };
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  addTimeBlock: (block: Omit<TimeBlock, "id">) => void;
  updateTimeBlock: (id: string, updates: Partial<TimeBlock>) => void;
  deleteTimeBlock: (id: string) => void;
  addProject: (project: Omit<Project, "id">) => void;
  addTag: (tag: Omit<Tag, "id">) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [tags, setTags] = useState<Tag[]>(INITIAL_TAGS);
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>(INITIAL_TIME_BLOCKS);
  const [calendarEvents] = useState<CalendarEvent[]>(INITIAL_CALENDAR_EVENTS);

  const addTask = (taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: taskData.progress ?? 0,
      status: taskData.status ?? "todo",
      priority: taskData.priority ?? "medium",
      important: taskData.important ?? false,
      urgent: taskData.urgent ?? false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setTimeBlocks((prev) => prev.filter((tb) => tb.taskId !== id));
  };

  const toggleTaskCompletion = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return { blocked: false };

    // Check dependencies if task is being completed
    if (task.status !== "completed" && task.dependencies && task.dependencies.length > 0) {
      const incompleteBlockingTasks = tasks.filter(
        (t) => task.dependencies?.includes(t.id) && t.status !== "completed"
      );
      if (incompleteBlockingTasks.length > 0) {
        return {
          blocked: true,
          blockingTaskNames: incompleteBlockingTasks.map((t) => t.title),
        };
      }
    }

    const nextStatus = task.status === "completed" ? "todo" : "completed";
    const completedAt = nextStatus === "completed" ? new Date().toISOString() : undefined;
    const progress = nextStatus === "completed" ? 100 : task.progress === 100 ? 0 : task.progress;

    updateTask(id, { status: nextStatus, completedAt, progress });
    return { blocked: false };
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId || !t.subtasks) return t;
        const updatedSubtasks = t.subtasks.map((st) =>
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        const completedCount = updatedSubtasks.filter((st) => st.completed).length;
        const calcProgress = Math.round((completedCount / updatedSubtasks.length) * 100);
        return {
          ...t,
          subtasks: updatedSubtasks,
          progress: calcProgress,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const addTimeBlock = (block: Omit<TimeBlock, "id">) => {
    const newBlock: TimeBlock = {
      ...block,
      id: `tb-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTimeBlocks((prev) => [...prev, newBlock]);
  };

  const updateTimeBlock = (id: string, updates: Partial<TimeBlock>) => {
    setTimeBlocks((prev) =>
      prev.map((tb) => (tb.id === id ? { ...tb, ...updates } : tb))
    );
  };

  const deleteTimeBlock = (id: string) => {
    setTimeBlocks((prev) => prev.filter((tb) => tb.id !== id));
  };

  const addProject = (projectData: Omit<Project, "id">) => {
    const newProj: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
    };
    setProjects((prev) => [...prev, newProj]);
  };

  const addTag = (tagData: Omit<Tag, "id">) => {
    const newTag: Tag = {
      ...tagData,
      id: `tag-${Date.now()}`,
    };
    setTags((prev) => [...prev, newTag]);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        projects,
        tags,
        timeBlocks,
        calendarEvents,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
        toggleSubtask,
        addTimeBlock,
        updateTimeBlock,
        deleteTimeBlock,
        addProject,
        addTag,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within TaskProvider");
  }
  return context;
}
