export type PriorityLevel = "Low" | "Medium" | "High" | "Critical";
export type TaskStatus = "Pending" | "In Progress" | "Completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // YYYY-MM-DDTHH:mm
  priority: PriorityLevel;
  status: TaskStatus;
  estimatedMinutes: number;
  space?: string;
  aiUrgencyScore?: number;
  aiTacticalStrategy?: string;
  aiQuickWinTimer?: number;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string; // YYYY-MM-DD
  progress: number; // 0 to 100
  category: string; // Work, Study, Health, Personal, etc.
}

export interface Habit {
  id: string;
  title: string;
  frequency: "Daily" | "Weekly";
  streak: number;
  history: { [dateString: string]: boolean }; // YYYY-MM-DD -> completed
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string; // ISO string
}

export interface PrioritizedTask {
  originalIndex: number;
  title: string;
  urgencyScore: number;
  aiPriority: string; // CRITICAL, HIGH, etc.
  tacticalStrategy: string;
  quickWinTimer: number;
}

export interface PrioritizeResponse {
  reasoning: string;
  prioritizedTasks: PrioritizedTask[];
}

export interface ScheduleBlock {
  timeSlot: string;
  activity: string;
  type: "FOCUS" | "RECHARGE" | "ROUTINE" | "DELEGATE";
  proTip: string;
}

export interface SchedulePlan {
  motivationQuote: string;
  scheduleBlocks: ScheduleBlock[];
}
