"use client";

import React, { useState } from "react";
import { Settings, Globe, Bell, Moon, RefreshCw, CheckCircle2, ShieldCheck, Key } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [googleConnected, setGoogleConnected] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedCalendars, setSelectedCalendars] = useState(["cal-1", "cal-2"]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleForceSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Settings & Integrations
        </h1>
        <p className="text-xs text-slate-500 font-medium">
          Manage Google Calendar synchronization, notifications, and app preferences
        </p>
      </div>

      {/* Google Calendar Integration Card */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Google Calendar 2-Way Sync</span>
                {googleConnected && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                    Connected
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-500">
                Connected Account: <span className="font-semibold text-slate-700 dark:text-slate-300">user@gmail.com</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleForceSync}
              disabled={isSyncing || !googleConnected}
              className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className={cn("w-3.5 h-3.5", isSyncing && "animate-spin")} />
              <span>{isSyncing ? "Syncing..." : "Force Sync"}</span>
            </button>

            <button
              onClick={() => setGoogleConnected(!googleConnected)}
              className={cn(
                "py-2 px-4 rounded-xl font-bold text-xs transition-all",
                googleConnected
                  ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              )}
            >
              {googleConnected ? "Disconnect" : "Connect Google Account"}
            </button>
          </div>
        </div>

        {/* Calendar Selection Checkboxes */}
        {googleConnected && (
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              Synchronized Calendars
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: "cal-1", name: "Personal Calendar", color: "#4285F4" },
                { id: "cal-2", name: "Academic & University", color: "#34A853" },
                { id: "cal-3", name: "Work & Projects", color: "#FBBC05" },
              ].map((cal) => {
                const isSelected = selectedCalendars.includes(cal.id);
                return (
                  <div
                    key={cal.id}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedCalendars(selectedCalendars.filter((c) => c !== cal.id));
                      } else {
                        setSelectedCalendars([...selectedCalendars, cal.id]);
                      }
                    }}
                    className={cn(
                      "p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all",
                      isSelected
                        ? "bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800"
                        : "bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cal.color }} />
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        {cal.name}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Notifications & System Preferences */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-card border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800 pb-3">
          <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Browser Notifications & Audio
          </h2>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Task Reminder Alerts
              </div>
              <div className="text-[11px] text-slate-500">
                Receive pop-up notifications at scheduled task start times
              </div>
            </div>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={() => setNotificationsEnabled(!notificationsEnabled)}
              className="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Pomodoro Finish Sound
              </div>
              <div className="text-[11px] text-slate-500">
                Play subtle ambient chime when focus timer finishes
              </div>
            </div>
            <input
              type="checkbox"
              defaultChecked
              className="rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
