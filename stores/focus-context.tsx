"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { FocusMode, FocusSessionStatus, FocusSession } from "@/features/tasks/types";
import { INITIAL_FOCUS_SESSIONS } from "@/features/tasks/mock-data";

interface FocusContextType {
  status: FocusSessionStatus;
  focusMode: FocusMode;
  plannedMinutes: number;
  remainingSeconds: number;
  selectedTaskId: string | null;
  selectedProjectId: string | null;
  completedSessions: FocusSession[];
  isFullscreenOpen: boolean;
  setIsFullscreenOpen: (open: boolean) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  completeTimer: () => void;
  abandonTimer: () => void;
  resetTimer: (minutes?: number, mode?: FocusMode) => void;
  attachTask: (taskId: string | null, projectId?: string | null) => void;
}

const FocusContext = createContext<FocusContextType | undefined>(undefined);

export function FocusProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<FocusSessionStatus>("idle");
  const [focusMode, setFocusMode] = useState<FocusMode>("standard");
  const [plannedMinutes, setPlannedMinutes] = useState<number>(25);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(25 * 60);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>("task-1");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>("proj-1");
  const [completedSessions, setCompletedSessions] = useState<FocusSession[]>(INITIAL_FOCUS_SESSIONS);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  const targetEndTimeRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Timestamp-accurate timer ticker
  useEffect(() => {
    if (status === "running" && targetEndTimeRef.current) {
      timerIntervalRef.current = setInterval(() => {
        const now = Date.now();
        const diff = Math.max(0, Math.ceil((targetEndTimeRef.current! - now) / 1000));
        setRemainingSeconds(diff);

        if (diff <= 0) {
          clearInterval(timerIntervalRef.current!);
          timerIntervalRef.current = null;
          setStatus("completed");
          // Record session
          const newSession: FocusSession = {
            id: `fs-${Date.now()}`,
            taskId: selectedTaskId || undefined,
            projectId: selectedProjectId || undefined,
            plannedMinutes,
            actualSeconds: plannedMinutes * 60,
            focusMode,
            startedAt: new Date(now - plannedMinutes * 60000).toISOString(),
            endedAt: new Date(now).toISOString(),
            status: "completed",
            interruptionCount: 0,
          };
          setCompletedSessions((prev) => [newSession, ...prev]);
        }
      }, 500);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [status, plannedMinutes, focusMode, selectedTaskId, selectedProjectId]);

  const startTimer = () => {
    targetEndTimeRef.current = Date.now() + remainingSeconds * 1000;
    setStatus("running");
  };

  const pauseTimer = () => {
    if (targetEndTimeRef.current) {
      const diff = Math.max(0, Math.ceil((targetEndTimeRef.current - Date.now()) / 1000));
      setRemainingSeconds(diff);
    }
    targetEndTimeRef.current = null;
    setStatus("paused");
  };

  const resumeTimer = () => {
    targetEndTimeRef.current = Date.now() + remainingSeconds * 1000;
    setStatus("running");
  };

  const completeTimer = () => {
    targetEndTimeRef.current = null;
    setStatus("completed");
    const newSession: FocusSession = {
      id: `fs-${Date.now()}`,
      taskId: selectedTaskId || undefined,
      projectId: selectedProjectId || undefined,
      plannedMinutes,
      actualSeconds: Math.max(1, plannedMinutes * 60 - remainingSeconds),
      focusMode,
      startedAt: new Date().toISOString(),
      endedAt: new Date().toISOString(),
      status: "completed",
      interruptionCount: 0,
    };
    setCompletedSessions((prev) => [newSession, ...prev]);
  };

  const abandonTimer = () => {
    targetEndTimeRef.current = null;
    setStatus("idle");
    setRemainingSeconds(plannedMinutes * 60);
  };

  const resetTimer = (minutes: number = 25, mode: FocusMode = "standard") => {
    targetEndTimeRef.current = null;
    setStatus("idle");
    setPlannedMinutes(minutes);
    setFocusMode(mode);
    setRemainingSeconds(minutes * 60);
  };

  const attachTask = (taskId: string | null, projectId: string | null = null) => {
    setSelectedTaskId(taskId);
    setSelectedProjectId(projectId);
  };

  return (
    <FocusContext.Provider
      value={{
        status,
        focusMode,
        plannedMinutes,
        remainingSeconds,
        selectedTaskId,
        selectedProjectId,
        completedSessions,
        isFullscreenOpen,
        setIsFullscreenOpen,
        startTimer,
        pauseTimer,
        resumeTimer,
        completeTimer,
        abandonTimer,
        resetTimer,
        attachTask,
      }}
    >
      {children}
    </FocusContext.Provider>
  );
}

export function useFocus() {
  const context = useContext(FocusContext);
  if (!context) {
    throw new Error("useFocus must be used within FocusProvider");
  }
  return context;
}
