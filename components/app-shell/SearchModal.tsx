"use client";

import React, { useState } from "react";
import { Search, X, CheckSquare, Folder, ArrowRight } from "lucide-react";
import { useUI } from "@/stores/ui-context";
import { useTasks } from "@/stores/task-context";
import Link from "next/link";

export function SearchModal() {
  const { isSearchOpen, setSearchOpen } = useUI();
  const { tasks, projects } = useTasks();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const filteredTasks = query.trim()
    ? tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          t.description?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredProjects = query.trim()
    ? projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-modal border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden relative">
        <div className="flex items-center px-4 py-3 border-b border-slate-200/80 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Search tasks, projects, tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none font-medium"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {!query.trim() && (
            <div className="text-center py-8 text-slate-400 text-sm">
              Type anything to search across your tasks, projects, and tags.
            </div>
          )}

          {query.trim() && filteredTasks.length === 0 && filteredProjects.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
              No matching tasks or projects found for &quot;{query}&quot;.
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Projects
              </div>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <Link
                    key={p.id}
                    href={`/tasks?project=${p.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {p.name}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {filteredTasks.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Tasks ({filteredTasks.length})
              </div>
              <div className="space-y-2">
                {filteredTasks.map((t) => (
                  <Link
                    key={t.id}
                    href="/tasks"
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <CheckSquare className="w-4 h-4 text-slate-400" />
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          {t.title}
                        </div>
                        {t.description && (
                          <div className="text-xs text-slate-500 line-clamp-1">{t.description}</div>
                        )}
                      </div>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {t.status}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
