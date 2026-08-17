"use client";

import React from "react";
import { AlertTriangle, X } from "lucide-react";

interface DependencyModalProps {
  isOpen: boolean;
  blockingTasks: string[];
  onClose: () => void;
  onForceComplete: () => void;
}

export function DependencyModal({
  isOpen,
  blockingTasks,
  onClose,
  onForceComplete,
}: DependencyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-modal border border-rose-200 dark:border-rose-900/40 shadow-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Task Has Incomplete Dependencies
            </h3>
            <p className="text-xs text-slate-500">
              The following prerequisite tasks are not completed yet:
            </p>
          </div>
        </div>

        <ul className="mb-6 space-y-2 max-h-40 overflow-y-auto">
          {blockingTasks.map((title, idx) => (
            <li
              key={idx}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>{title}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            Review Dependencies
          </button>
          <button
            onClick={onForceComplete}
            className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-md transition-all"
          >
            Complete Anyway
          </button>
        </div>
      </div>
    </div>
  );
}
