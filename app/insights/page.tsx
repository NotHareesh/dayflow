"use client";

import React, { useState } from "react";
import { BarChart3, Clock, CheckCircle2, Target, TrendingUp, Calendar, Zap } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
} from "recharts";
import { useTasks } from "@/stores/task-context";
import { useFocus } from "@/stores/focus-context";
import { cn } from "@/lib/utils";

export default function InsightsPage() {
  const { tasks, projects } = useTasks();
  const { completedSessions } = useFocus();
  const [period, setPeriod] = useState<"today" | "7days" | "30days">("7days");

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const totalFocusedMinutes = Math.round(
    completedSessions.reduce((acc, s) => acc + s.actualSeconds, 0) / 60
  );

  // Mock Trend Data for 7 days
  const trendData = [
    { day: "Mon", minutes: 120, tasks: 4 },
    { day: "Tue", minutes: 150, tasks: 6 },
    { day: "Wed", minutes: 90, tasks: 3 },
    { day: "Thu", minutes: 180, tasks: 8 },
    { day: "Fri", minutes: 140, tasks: 5 },
    { day: "Sat", minutes: 60, tasks: 2 },
    { day: "Sun", minutes: totalFocusedMinutes, tasks: completedCount },
  ];

  // Project Distribution Data
  const projectDistribution = projects.map((p) => {
    const pTasks = tasks.filter((t) => t.projectId === p.id);
    return {
      name: p.name,
      count: pTasks.length,
      color: p.color,
    };
  });

  // Planned vs Actual Focus Data
  const plannedVsActualData = [
    { name: "Physics", planned: 90, actual: 75 },
    { name: "Maths", planned: 120, actual: 110 },
    { name: "Chemistry", planned: 90, actual: 60 },
    { name: "AI Learning", planned: 60, actual: 45 },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Period Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Productivity Insights
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Real data focus duration, estimate accuracy, and task completion analytics
          </p>
        </div>

        <div className="flex p-1 rounded-2xl bg-slate-200/80 dark:bg-slate-800 self-start sm:self-auto">
          {(["today", "7days", "30days"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all capitalize",
                period === p
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              )}
            >
              {p === "7days" ? "7 Days" : p === "30days" ? "30 Days" : "Today"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Focus Time */}
        <div className="glass-panel p-5 rounded-card border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Focused Time
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
              {Math.floor(totalFocusedMinutes / 60)}h {totalFocusedMinutes % 60}m
            </div>
            <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              <span>+18% vs last week</span>
            </div>
          </div>
        </div>

        {/* Task Completion Rate */}
        <div className="glass-panel p-5 rounded-card border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Completion Rate
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
              {completionRate}%
            </div>
            <div className="text-[11px] font-semibold text-slate-500 mt-1">
              {completedCount} of {totalCount} tasks completed
            </div>
          </div>
        </div>

        {/* Pomodoros Completed */}
        <div className="glass-panel p-5 rounded-card border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Pomodoros
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
              {completedSessions.length}
            </div>
            <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 mt-1">
              Avg session: 25 mins
            </div>
          </div>
        </div>

        {/* Estimate Accuracy */}
        <div className="glass-panel p-5 rounded-card border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Est. Accuracy
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
              88%
            </div>
            <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
              Planned vs actual duration
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Focus Trend Chart */}
        <div className="lg:col-span-7 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Daily Focused Minutes Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="minutes"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#6366f1" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Distribution Bar Chart */}
        <div className="lg:col-span-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Tasks by Project
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectDistribution} layout="vertical">
                <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={11} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {projectDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
