"use client";

import React, { useState, useEffect } from "react";
import { Clock, Plus, Trash2, GripVertical, CheckCircle2 } from "lucide-react";
import { useTasks } from "@/stores/task-context";
import { TimeBlock } from "@/features/tasks/types";
import { cn } from "@/lib/utils";

export function VisualTimeline() {
  const { timeBlocks, tasks, deleteTimeBlock, addTimeBlock } = useTasks();
  const [currentMinutesFromMidnight, setCurrentMinutesFromMidnight] = useState<number>(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentMinutesFromMidnight(now.getHours() * 60 + now.getMinutes());
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const startHour = 8;
  const endHour = 20;
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i);

  // Convert ISO time string to top percentage & height
  const calculatePosition = (startsAt: string, endsAt: string) => {
    const start = new Date(startsAt);
    const end = new Date(endsAt);

    const startMins = start.getHours() * 60 + start.getMinutes();
    const endMins = end.getHours() * 60 + end.getMinutes();

    const timelineStartMins = startHour * 60;
    const totalTimelineMins = (endHour - startHour + 1) * 60;

    const topPct = Math.max(0, ((startMins - timelineStartMins) / totalTimelineMins) * 100);
    const heightPct = Math.max(
      4,
      Math.min(100 - topPct, ((endMins - startMins) / totalTimelineMins) * 100)
    );

    return { topPct, heightPct };
  };

  const handleQuickBlockAdd = (hour: number) => {
    const todayStr = new Date().toISOString().split("T")[0];
    const startHourStr = hour.toString().padStart(2, "0");
    const endHourStr = (hour + 1).toString().padStart(2, "0");

    addTimeBlock({
      title: "Planned Focus Time",
      startsAt: `${todayStr}T${startHourStr}:00:00`,
      endsAt: `${todayStr}T${endHourStr}:00:00`,
      source: "manual",
      color: "#6366f1",
    });
  };

  const timelineStartMins = startHour * 60;
  const totalTimelineMins = (endHour - startHour + 1) * 60;
  const currentTimeTopPct =
    currentMinutesFromMidnight >= timelineStartMins &&
    currentMinutesFromMidnight <= timelineStartMins + totalTimelineMins
      ? ((currentMinutesFromMidnight - timelineStartMins) / totalTimelineMins) * 100
      : null;

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm flex flex-col h-[700px] relative">
      <div className="flex items-center justify-between mb-4 border-b border-slate-200/60 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Daily Timeline</h2>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
          08:00 – 20:00
        </span>
      </div>

      {/* Timeline Grid */}
      <div className="flex-1 relative overflow-y-auto pr-2">
        {/* Red Current Time Line */}
        {currentTimeTopPct !== null && (
          <div
            className="absolute left-12 right-0 border-t-2 border-rose-500 z-20 flex items-center transition-all duration-300"
            style={{ top: `${currentTimeTopPct}%` }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500 -ml-1 shadow-sm" />
            <span className="text-[10px] font-mono font-bold bg-rose-500 text-white px-1.5 py-0.5 rounded ml-1 shadow-xs">
              NOW
            </span>
          </div>
        )}

        {/* Hourly Grid Rows */}
        <div className="space-y-12">
          {hours.map((h) => (
            <div key={h} className="flex items-center gap-3 group relative">
              <span className="text-xs font-mono font-medium text-slate-400 w-10 text-right select-none">
                {h.toString().padStart(2, "0")}:00
              </span>
              <div className="flex-1 h-px bg-slate-200/60 dark:bg-slate-800 group-hover:bg-indigo-300 dark:group-hover:bg-indigo-800 transition-colors" />

              {/* Quick Hover Add Button */}
              <button
                onClick={() => handleQuickBlockAdd(h)}
                className="opacity-0 group-hover:opacity-100 absolute right-2 p-1 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-opacity"
                title={`Schedule block at ${h}:00`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Render Time Block Cards Over Grid */}
        <div className="absolute top-0 bottom-0 left-14 right-2 pointer-events-none">
          {timeBlocks.map((block) => {
            const { topPct, heightPct } = calculatePosition(block.startsAt, block.endsAt);
            const linkedTask = block.taskId ? tasks.find((t) => t.id === block.taskId) : null;

            return (
              <div
                key={block.id}
                className="absolute left-0 right-0 rounded-2xl p-3 shadow-md pointer-events-auto border transition-all duration-200 group flex items-center justify-between"
                style={{
                  top: `${topPct}%`,
                  height: `${heightPct}%`,
                  backgroundColor: `${block.color}15`,
                  borderColor: `${block.color}40`,
                  borderLeftWidth: "6px",
                  borderLeftColor: block.color,
                }}
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <GripVertical className="w-4 h-4 text-slate-400 opacity-50 cursor-grab" />
                  <div className="truncate">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {block.title}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 truncate">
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

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {linkedTask && linkedTask.status === "completed" && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  )}
                  <button
                    onClick={() => deleteTimeBlock(block.id)}
                    className="p-1 rounded-lg hover:bg-rose-100 text-rose-500 transition-colors"
                    title="Remove block"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
