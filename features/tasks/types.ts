export type TaskStatus = "inbox" | "todo" | "in_progress" | "completed" | "cancelled";
export type PriorityLevel = "none" | "low" | "medium" | "high";

export interface Subtask {
  id: string;
  taskId: string;
  title: string;
  completed: boolean;
}

export interface Project {
  id: string;
  name: string;
  color: string; // hex or HSL tailwind color class
  icon?: string;
  description?: string;
  archived?: boolean;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  userId?: string;
  projectId?: string;
  parentTaskId?: string;
  title: string;
  description?: string;

  status: TaskStatus;
  priority: PriorityLevel;

  important: boolean;
  urgent: boolean;

  startDate?: string; // ISO date
  dueDate?: string; // ISO date

  estimatedMinutes?: number;
  estimatedPomodoros?: number;

  progress: number; // 0 - 100

  recurrenceRule?: string; // e.g. "daily", "weekly", "weekdays"

  subtasks?: Subtask[];
  tags?: string[]; // tag IDs
  dependencies?: string[]; // array of task IDs that block this task

  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export type TimeBlockSource = "task" | "manual" | "google_calendar";

export interface TimeBlock {
  id: string;
  userId?: string;
  taskId?: string;
  calendarEventId?: string;

  title: string;

  startsAt: string; // ISO timestamp
  endsAt: string; // ISO timestamp

  source: TimeBlockSource;
  color: string;

  createdAt?: string;
  updatedAt?: string;
}

export type FocusMode = "standard" | "preset_50_10" | "preset_90_15" | "custom";
export type FocusSessionStatus = "idle" | "running" | "paused" | "break" | "completed" | "abandoned";

export interface FocusSession {
  id: string;
  userId?: string;
  taskId?: string;
  projectId?: string;

  plannedMinutes: number;
  actualSeconds: number;

  focusMode: FocusMode;

  startedAt?: string;
  endedAt?: string;

  status: FocusSessionStatus;

  interruptionCount: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  color: string;
  calendarName?: string;
  isGoogle?: boolean;
  location?: string;
  description?: string;
}
