"use client";

import React, { useState, useEffect, useRef } from "react";
import { Task, PriorityLevel, TaskStatus } from "../types";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  AlertCircle, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Zap, 
  Play, 
  Pause, 
  RotateCcw, 
  Check, 
  CheckCircle2, 
  Circle, 
  Award, 
  Flame, 
  Brain, 
  Timer, 
  BookOpen, 
  AlertTriangle 
} from "lucide-react";

interface CalendarViewProps {
  tasks: Task[];
  onUpdateTasks?: (tasks: Task[]) => void;
  generatedSchedule?: {
    motivationQuote: string;
    scheduleBlocks: Array<{
      timeSlot: string;
      activity: string;
      type: "FOCUS" | "RECHARGE" | "ROUTINE" | "DELEGATE";
      proTip: string;
    }>;
  } | null;
  onSetGeneratedSchedule?: (schedule: any) => void;
}

export default function CalendarView({ 
  tasks, 
  onUpdateTasks, 
  generatedSchedule, 
  onSetGeneratedSchedule 
}: CalendarViewProps) {
  // Navigation states
  const [currentDate, setCurrentDate] = useState(() => new Date(2026, 5, 1)); // Default June 2026
  const [selectedDay, setSelectedDay] = useState<number | null>(29); // Pre-select today (June 29, 2026)

  // Pomodoro timer states
  const [timeLeft, setTimeLeft] = useState(1500); // 25 minutes default
  const [totalDuration, setTotalDuration] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [focusedTaskId, setFocusedTaskId] = useState<string | null>(null);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [focusStreak, setFocusStreak] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);

  // Breathing guidance states (e.g., inhale 4s, hold 4s, exhale 4s)
  const [breathingPhase, setBreathingPhase] = useState<"Inhale" | "Hold" | "Exhale">("Inhale");
  const [breathingCounter, setBreathingCounter] = useState(0);

  // AI Hourly Scheduler states inside Calendar
  const [isGeneratingSchedule, setIsGeneratingSchedule] = useState(false);
  const [scheduleError, setScheduleError] = useState("");
  const [dayContext, setDayContext] = useState("Intense deep work focus block");
  const [showCustomContext, setShowCustomContext] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed, 5 is June

  // Calculate parameters for selected month dynamically
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sun, 1 = Mon, etc.
  
  // Convert standard JS getDay() [0=Sun, 1=Mon, ..., 6=Sat] 
  // to index where Mon=0, Tue=1, ..., Sat=5, Sun=6
  const startDayOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" });
  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Helper to check if a day has a deadline
  const getTasksForDay = (day: number) => {
    return tasks.filter((t) => {
      if (!t.deadline) return false;
      const deadlineDate = new Date(t.deadline);
      return (
        deadlineDate.getFullYear() === year &&
        deadlineDate.getMonth() === month &&
        deadlineDate.getDate() === day
      );
    });
  };

  // Helper to check if a day is today (June 29, 2026)
  const checkIsToday = (dayNum: number) => {
    const today = new Date(2026, 5, 29); // June 29, 2026
    return (
      today.getFullYear() === year &&
      today.getMonth() === month &&
      today.getDate() === dayNum
    );
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null); // Clear selected day to avoid out-of-bounds selection
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  };

  // Safe countdown timer effect
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    if (isRunning) {
      intervalId = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setCompletedSessions((c) => c + 1);
            setFocusStreak((s) => s + 1);
            setShowCelebration(true);
            if (intervalId) clearInterval(intervalId);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning]);

  // Breathing pacing effect
  useEffect(() => {
    let breathInterval: NodeJS.Timeout | null = null;
    if (isRunning) {
      breathInterval = setInterval(() => {
        setBreathingCounter((prev) => {
          const nextVal = (prev + 1) % 12; // 12-second cycle
          if (nextVal < 4) {
            setBreathingPhase("Inhale");
          } else if (nextVal < 8) {
            setBreathingPhase("Hold");
          } else {
            setBreathingPhase("Exhale");
          }
          return nextVal;
        });
      }, 1000);
    } else {
      setBreathingPhase("Inhale");
      setBreathingCounter(0);
    }
    return () => {
      if (breathInterval) clearInterval(breathInterval);
    };
  }, [isRunning]);

  // Handle task status toggling directly inside the Calendar View
  const handleToggleTaskStatus = (taskId: string) => {
    if (!onUpdateTasks) return;
    const updatedTasks = tasks.map((t) => {
      if (t.id === taskId) {
        const nextStatus: TaskStatus = t.status === "Completed" ? "Pending" : "Completed";
        return { ...t, status: nextStatus };
      }
      return t;
    });
    onUpdateTasks(updatedTasks);
  };

  // Pre-load task into timer focus mode
  const handleLoadTaskToTimer = (task: Task) => {
    setFocusedTaskId(task.id);
    const durationSec = (task.estimatedMinutes || 25) * 60;
    setTimeLeft(durationSec);
    setTotalDuration(durationSec);
    setIsRunning(true);
  };

  const handleGenerateHourlySchedule = async () => {
    if (tasks.length === 0) {
      setScheduleError("Please make sure you have active tasks first.");
      return;
    }

    setIsGeneratingSchedule(true);
    setScheduleError("");

    try {
      const response = await fetch("/api/ai/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          tasks: tasks.filter(t => t.status !== "Completed"),
          dayContext: dayContext || "Intense deep work focus block"
        })
      });

      if (!response.ok) {
        throw new Error("Unable to formulate a schedule block at this time. Check API keys.");
      }

      const scheduleData = await response.json();
      if (onSetGeneratedSchedule) {
        onSetGeneratedSchedule(scheduleData);
      }
    } catch (err: any) {
      console.error(err);
      setScheduleError(err.message || "Failed to broadcast scheduling request.");
    } finally {
      setIsGeneratingSchedule(false);
    }
  };

  // Preset timers
  const setTimerPreset = (minutes: number) => {
    setIsRunning(false);
    const sec = minutes * 60;
    setTimeLeft(sec);
    setTotalDuration(sec);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Circular progress calculation
  const progressRatio = timeLeft / totalDuration;
  const strokeDashoffset = isNaN(progressRatio) ? 0 : 251.2 * (1 - progressRatio);

  const selectedDayTasks = selectedDay !== null ? getTasksForDay(selectedDay) : [];
  const focusedTask = tasks.find((t) => t.id === focusedTaskId);

  return (
    <div className="space-y-8 select-none" id="calendar-view-container">
      {/* Celebration Notification */}
      {showCelebration && (
        <div className="fixed top-4 right-4 z-50 bg-dark-card border-2 border-brand-yellow rounded-xl p-5 shadow-2xl max-w-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow rounded-lg">
              <Award size={20} className="animate-bounce" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">Focus Block Completed!</h4>
              <p className="text-xs text-zinc-400 font-light">
                Amazing work! You successfully crushed your focus goal. Take a quick breather to replenish your mind.
              </p>
              {focusedTask && (
                <div className="pt-2">
                  <button
                    onClick={() => {
                      handleToggleTaskStatus(focusedTask.id);
                      setShowCelebration(false);
                    }}
                    className="px-3 py-1.5 bg-brand-yellow hover:bg-brand-yellow-hover text-black font-mono text-[10px] font-bold rounded transition-all cursor-pointer"
                  >
                    MARK "{focusedTask.title.toUpperCase()}" COMPLETED
                  </button>
                </div>
              )}
              <div className="flex items-center gap-4 pt-2.5">
                <button
                  onClick={() => setShowCelebration(false)}
                  className="text-[10px] font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer"
                >
                  DISMISS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-zinc-900 pb-5">
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
          Focus Calendar & Deep-Work Engine
        </h1>
        <p className="text-zinc-400 text-xs mt-1 font-light">
          Manage upcoming deadline heatmaps, inspect daily task schedules, and launch interactive high-stakes focus blocks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column - Monthly Matrix & Day inspector (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Monthly Heatmap Calendar */}
          <div className="bg-dark-card border border-[#222] rounded-xl p-5 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <CalendarIcon size={18} className="text-brand-yellow" />
                {monthName}
              </h3>
              <div className="flex items-center space-x-1 font-mono text-[10px] text-zinc-500">
                <button 
                  onClick={handlePrevMonth}
                  className="p-1 hover:text-white bg-zinc-950 border border-zinc-850 rounded transition-colors cursor-pointer" 
                  title="Previous Month"
                >
                  <ChevronLeft size={14} />
                </button>
                <button 
                  onClick={handleNextMonth}
                  className="p-1 hover:text-white bg-zinc-950 border border-zinc-850 rounded transition-colors cursor-pointer" 
                  title="Next Month"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Weekday labels */}
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-mono text-zinc-500 font-bold border-b border-[#111] pb-2">
              {weekdays.map((wd) => (
                <span key={wd}>{wd.toUpperCase()}</span>
              ))}
            </div>

            {/* Calendar Days Matrix */}
            <div className="grid grid-cols-7 gap-2">
              {/* Generate empty offsets for padding */}
              {Array.from({ length: startDayOffset }).map((_, idx) => (
                <div key={`offset-${idx}`} className="h-16 bg-transparent" />
              ))}

              {/* Generate actual month days */}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const dayTasks = getTasksForDay(dayNum);
                const hasDeadline = dayTasks.length > 0;
                const hasCriticalDeadline = dayTasks.some((t) => t.priority === "Critical" || t.priority === "High");
                const isToday = checkIsToday(dayNum);
                const isSelected = selectedDay === dayNum;

                // Heatmap dynamic backgrounds
                let borderStyle = "border-zinc-900 hover:border-zinc-800 bg-zinc-950/40";
                if (isSelected) {
                  borderStyle = "bg-[#facc15]/10 border-[#facc15] ring-1 ring-[#facc15]/30";
                } else if (isToday) {
                  borderStyle = "bg-[#facc15]/5 border-zinc-700 hover:border-[#facc15]";
                } else if (hasDeadline) {
                  borderStyle = hasCriticalDeadline
                    ? "bg-red-500/[0.04] border-red-500/20 hover:border-red-500/50"
                    : "bg-amber-500/[0.04] border-amber-500/20 hover:border-amber-500/50";
                }

                return (
                  <button
                    key={`day-${dayNum}`}
                    onClick={() => setSelectedDay(dayNum)}
                    className={`h-16 rounded-lg p-2 border transition-all flex flex-col justify-between relative text-left group cursor-pointer ${borderStyle}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`text-[10px] font-mono font-bold ${
                        isSelected ? "text-brand-yellow" : isToday ? "text-white underline decoration-brand-yellow decoration-2 underline-offset-2" : "text-zinc-500 group-hover:text-zinc-300"
                      }`}>
                        {dayNum}
                      </span>
                      {isToday && (
                        <span className="w-1 h-1 rounded-full bg-brand-yellow" />
                      )}
                    </div>

                    {/* Deadline Heat Indicators */}
                    <div className="flex flex-wrap gap-1">
                      {dayTasks.slice(0, 3).map((t) => (
                        <div
                          key={t.id}
                          className={`w-1.5 h-1.5 rounded-full ${
                            t.status === "Completed"
                              ? "bg-zinc-700"
                              : t.priority === "Critical" || t.priority === "High"
                              ? "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.5)]"
                              : "bg-brand-yellow shadow-[0_0_6px_rgba(250,204,21,0.5)]"
                          }`}
                          title={t.title}
                        />
                      ))}
                      {dayTasks.length > 3 && (
                        <span className="text-[7px] font-mono font-bold text-zinc-500">
                          +{dayTasks.length - 3}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Heatmap Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-zinc-850 font-mono text-[9px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_4px_rgba(239,68,68,0.6)]" /> CRITICAL SPRINT
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-yellow shadow-[0_0_4px_rgba(250,204,21,0.6)]" /> STANDARD SPRINT
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-zinc-700" /> COMPLETED DEBT
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-brand-yellow/10 border border-brand-yellow rounded-sm" /> SELECTED TARGET
              </span>
            </div>
          </div>

          {/* Day Inspector & Tasks List (Dynamic) */}
          <div className="bg-dark-card border border-[#222] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
              <div>
                <h4 className="font-display font-bold text-sm text-white">
                  {selectedDay !== null 
                    ? `Deadlines Scheduled: ${currentDate.toLocaleString("default", { month: "short" })} ${selectedDay}, ${year}`
                    : "No Day Selected"}
                </h4>
                <p className="text-[11px] text-zinc-500 font-light mt-0.5">
                  Inspect goals, mark completions, or load task weights directly into deep-focus sprints.
                </p>
              </div>
              <span className="text-[10px] font-mono bg-zinc-950 border border-zinc-850 px-2 py-0.5 rounded text-brand-yellow">
                {selectedDayTasks.length} {selectedDayTasks.length === 1 ? "DEADLINE" : "DEADLINES"}
              </span>
            </div>

            {selectedDayTasks.length > 0 ? (
              <div className="space-y-3.5 max-h-75 overflow-y-auto pr-1">
                {selectedDayTasks.map((t) => {
                  const isCompleted = t.status === "Completed";
                  const isHigh = t.priority === "Critical" || t.priority === "High";
                  
                  return (
                    <div 
                      key={t.id} 
                      className={`p-4 rounded-lg border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isCompleted
                          ? "bg-zinc-950/20 border-zinc-900/60 opacity-60"
                          : isHigh
                          ? "bg-red-500/2 border-red-500/10 hover:border-red-500/20"
                          : "bg-zinc-950/40 border-zinc-900 hover:border-brand-yellow/20"
                      }`}
                    >
                      <div className="flex items-start gap-3.5 max-w-lg">
                        {/* Interactive Task Checker */}
                        <button
                          onClick={() => handleToggleTaskStatus(t.id)}
                          className="mt-0.5 text-zinc-500 hover:text-brand-yellow transition-colors cursor-pointer shrink-0"
                          title={isCompleted ? "Mark Pending" : "Mark Completed"}
                        >
                          {isCompleted ? (
                            <CheckCircle2 size={18} className="text-brand-yellow" />
                          ) : (
                            <Circle size={18} />
                          )}
                        </button>
                        
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-xs font-bold leading-none ${isCompleted ? "line-through text-zinc-600" : "text-white"}`}>
                              {t.title}
                            </span>
                            
                            {/* Priority Badge */}
                            <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded-sm font-bold ${
                              t.priority === "Critical"
                                ? "bg-red-500/10 text-red-400 border border-red-500/20"
                                : t.priority === "High"
                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                : "bg-zinc-900 text-zinc-400 border border-zinc-850"
                            }`}>
                              {t.priority.toUpperCase()}
                            </span>

                            {t.aiUrgencyScore && (
                              <span className="text-[8px] font-mono text-brand-yellow bg-brand-yellow/5 border border-brand-yellow/10 px-1 py-0.5 rounded-sm">
                                {t.aiUrgencyScore}% URGENT
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                            {t.description || "No tactical details supplied."}
                          </p>
                        </div>
                      </div>

                      {/* Launch Actions */}
                      <div className="flex items-center gap-2 sm:self-center">
                        <span className="text-[10px] font-mono text-zinc-500 mr-2 shrink-0">
                          {t.estimatedMinutes || 25}m
                        </span>
                        {!isCompleted && (
                          <button
                            onClick={() => handleLoadTaskToTimer(t)}
                            className="px-3 py-1.5 bg-zinc-900 hover:bg-brand-yellow text-zinc-400 hover:text-black font-mono text-[10px] font-bold rounded border border-zinc-800 hover:border-brand-yellow transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                          >
                            <Zap size={11} />
                            FOCUS SPRINT
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-zinc-950/20 border border-dashed border-zinc-850 rounded-xl py-8 text-center text-zinc-500 space-y-2">
                <BookOpen size={24} className="mx-auto text-zinc-700" />
                <div>
                  <h5 className="text-xs font-semibold text-zinc-300">No deadlines scheduled today</h5>
                  <p className="text-[10px] text-zinc-500 font-light max-w-xs mx-auto mt-1">
                    Use this time to review active goals, secure consistent daily habit streaks, or generate a fresh schedule block.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Column - Deep-Work Timer & AI Hourly blocks (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Bento Card 1: Interactive Pomodoro Deep-Work Engine */}
          <div className="bg-dark-card border border-[#222] rounded-xl p-5 space-y-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/2 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
              <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
                <Timer size={14} className="text-brand-yellow" />
                Deep-Work Engine
              </h3>
              <div className="flex items-center gap-1 text-[9px] font-mono text-zinc-500">
                <Flame size={10} className="text-orange-500 animate-pulse" />
                <span>Streak: {focusStreak} blocks</span>
              </div>
            </div>

            {/* Circle Progress Timer & breathing paces */}
            <div className="flex flex-col items-center justify-center space-y-4 py-3">
              
              {/* Radial Progress Graphic */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Background Ring */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-zinc-900 fill-transparent"
                    strokeWidth="4"
                  />
                  {/* Glowing progress layer */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-brand-yellow fill-transparent transition-all duration-300"
                    strokeWidth="4"
                    strokeDasharray="251.2"
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>

                {/* Centered Ticking Display */}
                <div className="absolute flex flex-col items-center justify-center text-center space-y-0.5">
                  <span className="text-3xl font-extrabold text-white tracking-wider font-sans [text-shadow:0_0_12px_rgba(250,204,21,0.25)]">
                    {formatTime(timeLeft)}
                  </span>
                  <span className={`text-[8px] font-mono font-bold uppercase tracking-widest ${
                    isRunning ? "text-brand-yellow animate-pulse" : "text-zinc-500"
                  }`}>
                    {isRunning ? "FOCUS SPRINTING" : "TIMER IDLE"}
                  </span>
                </div>
              </div>

              {/* Dynamic Breathing Guidance Overlay (Crucial for lowering crunch pressure!) */}
              {isRunning && (
                <div className="text-center space-y-1 bg-zinc-950/80 border border-zinc-900 px-3 py-1.5 rounded-lg w-full max-w-50 animate-in fade-in duration-300">
                  <span className="text-[8px] font-mono text-zinc-500 block uppercase tracking-wider">Breathing Coach</span>
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-yellow opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-yellow"></span>
                    </span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest font-mono">
                      {breathingPhase}
                    </span>
                  </div>
                </div>
              )}

              {/* Task Link indicator */}
              {focusedTask ? (
                <div className="w-full text-center space-y-0.5 bg-brand-yellow/5 border border-brand-yellow/10 px-3 py-2 rounded-lg">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block">LOCK FOCUS ON:</span>
                  <span className="text-[11px] font-bold text-brand-yellow truncate block max-w-60 mx-auto">
                    {focusedTask.title}
                  </span>
                  <button 
                    onClick={() => setFocusedTaskId(null)}
                    className="text-[8px] font-mono text-zinc-600 hover:text-zinc-400 transition-colors"
                  >
                    UNLINK TASK
                  </button>
                </div>
              ) : (
                <p className="text-[10px] text-zinc-500 italic text-center font-light">
                  "No task locked. Select a deadline from the inspector to sync weights."
                </p>
              )}

              {/* Pre-set Intervals */}
              <div className="flex justify-center items-center gap-2 w-full pt-2">
                <button
                  onClick={() => setTimerPreset(15)}
                  className="px-2.5 py-1 text-[9px] font-mono font-bold border border-zinc-850 hover:border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-white rounded transition-colors cursor-pointer"
                >
                  15M SPRINT
                </button>
                <button
                  onClick={() => setTimerPreset(25)}
                  className="px-2.5 py-1 text-[9px] font-mono font-bold border border-zinc-850 hover:border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-white rounded transition-colors cursor-pointer"
                >
                  25M POMO
                </button>
                <button
                  onClick={() => setTimerPreset(50)}
                  className="px-2.5 py-1 text-[9px] font-mono font-bold border border-zinc-850 hover:border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-white rounded transition-colors cursor-pointer"
                >
                  50M DEEP
                </button>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3 pt-3 w-full border-t border-zinc-850">
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setTimeLeft(totalDuration);
                  }}
                  className="p-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all cursor-pointer"
                  title="Reset Timer"
                >
                  <RotateCcw size={14} />
                </button>

                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`px-6 py-2 rounded-lg font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    isRunning 
                      ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 hover:bg-amber-500/20" 
                      : "bg-brand-yellow hover:bg-brand-yellow-hover text-black shadow-[0_0_15px_rgba(250,204,21,0.15)]"
                  }`}
                >
                  {isRunning ? (
                    <>
                      <Pause size={12} className="fill-current" />
                      PAUSE BLOCK
                    </>
                  ) : (
                    <>
                      <Play size={12} className="fill-current" />
                      START BLOCK
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* Bento Card 2: AI Hourly Game Plan (Pre-existing) */}
          <div className="bg-dark-card border border-[#222] rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles size={14} className="text-brand-yellow" />
                <h3 className="font-display font-bold text-sm text-white">
                  AI Hourly Game Plan
                </h3>
              </div>
              <span className="text-[9px] font-mono bg-brand-yellow/10 border border-brand-yellow/20 text-brand-yellow px-2 py-0.5 rounded">
                HOURLY BLOCKING
              </span>
            </div>

            {/* Quick Context & Generation controls */}
            <div className="space-y-3 bg-zinc-950/40 border border-zinc-900 rounded-lg p-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono text-zinc-400">Survival Context:</span>
                <button
                  onClick={() => setShowCustomContext(!showCustomContext)}
                  className="text-brand-yellow hover:underline font-mono text-[10px] cursor-pointer"
                >
                  {showCustomContext ? "CLOSE" : "CUSTOMIZE"}
                </button>
              </div>

              {showCustomContext ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={dayContext}
                    onChange={(e) => setDayContext(e.target.value)}
                    placeholder="e.g., Exam tomorrow, absolute focus..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-white placeholder-zinc-600 focus:outline-none ffocus:border-brand-yellow"
                  />
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Intense survival mode",
                    "Standard focus sprint",
                    "Exam preparation",
                    "Production debugging"
                  ].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => {
                        setDayContext(preset);
                        // Trigger generation immediately with the new preset
                        setTimeout(() => handleGenerateHourlySchedule(), 50);
                      }}
                      className={`px-2 py-1 text-[9px] font-mono rounded border transition-all cursor-pointer ${
                        dayContext === preset
                          ? "bg-brand-yellow/10 border-brand-yellow text-brand-yellow"
                          : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {preset.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}

              {/* Generate button */}
              <button
                onClick={handleGenerateHourlySchedule}
                disabled={isGeneratingSchedule || tasks.length === 0}
                className="w-full py-2 bg-zinc-900 hover:bg-brand-yellow text-zinc-400 hover:text-black hover:font-bold border border-zinc-800 hover:border-brand-yellow font-mono text-xs rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                {isGeneratingSchedule ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    COMPILING BLOCKS...
                  </>
                ) : (
                  <>
                    <Sparkles size={11} className="fill-current" />
                    {generatedSchedule ? "REGENERATE GAME PLAN" : "GENERATE GAME PLAN"}
                  </>
                )}
              </button>

              {scheduleError && (
                <p className="text-[10px] text-red-500 font-mono text-center">
                  {scheduleError}
                </p>
              )}
            </div>

            {generatedSchedule ? (
              <div className="space-y-4 animate-in fade-in duration-300">
                {/* Motivation quote */}
                {generatedSchedule.motivationQuote && (
                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-lg text-[11px] leading-relaxed text-zinc-400 italic font-light">
                    "{generatedSchedule.motivationQuote}"
                  </div>
                )}

                {/* Hourly timeline blocks */}
                <div className="space-y-3 max-h-75 overflow-y-auto pr-1">
                  {generatedSchedule.scheduleBlocks.map((block, idx) => {
                    const isFocus = block.type === "FOCUS";
                    const isBreak = block.type === "RECHARGE";

                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-lg border flex flex-col gap-1.5 transition-all ${
                          isFocus
                            ? "bg-brand-yellow/5 order-brand-yellow/20"
                            : isBreak
                            ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-400"
                            : "bg-zinc-950 border-zinc-900"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] font-bold text-zinc-500 flex items-center gap-1">
                            <Clock size={10} />
                            {block.timeSlot}
                          </span>
                          <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded font-extrabold ${
                            isFocus
                              ? "bg-brand-yellow/10 text-brand-yellow border border-brand-yellow/20"
                              : isBreak
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : "bg-zinc-900 text-zinc-400 border border-zinc-850"
                          }`}>
                            {block.type}
                          </span>
                        </div>

                        <h4 className="font-display font-bold text-xs text-white">
                          {block.activity}
                        </h4>

                        {block.proTip && (
                          <p className="text-[10px] text-zinc-400 leading-relaxed font-light pl-2 border-l border-zinc-800">
                            <b className="text-[9px] font-mono text-brand-yellow not-italic uppercase tracking-wide mr-1">PRO-TIP:</b>
                            {block.proTip}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="bg-zinc-950/50 border border-dashed border-zinc-850 rounded-xl p-8 text-center space-y-3.5">
                <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                  <Clock size={16} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-white">Timeline is inactive</h4>
                  <p className="text-[11px] text-zinc-500 font-light max-w-xs mx-auto">
                    Click <b>GENERATE GAME PLAN</b> above to launch a dynamic hour-by-hour scheduling algorithm.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
