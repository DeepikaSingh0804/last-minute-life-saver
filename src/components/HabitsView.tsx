import React, { useState } from "react";
import { Habit } from "../types";
import { 
  Plus, Trash2, Flame, Percent, CheckCircle2, Circle, Sparkles, TrendingUp, Calendar
} from "lucide-react";

interface HabitsViewProps {
  habits: Habit[];
  onUpdateHabits: (habits: Habit[]) => void;
}

export default function HabitsView({ habits, onUpdateHabits }: HabitsViewProps) {
  const [title, setTitle] = useState("");
  const [frequency, setFrequency] = useState<"Daily" | "Weekly">("Daily");

  // Get current date string (YYYY-MM-DD)
  const getTodayDateString = () => {
    return new Date().toISOString().slice(0, 10);
  };

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newHabit: Habit = {
      id: Math.random().toString(36).substring(2, 9),
      title: title.trim(),
      frequency,
      streak: 0,
      history: {}
    };

    onUpdateHabits([...habits, newHabit]);
    setTitle("");
    setFrequency("Daily");
  };

  const handleToggleToday = (habitId: string) => {
    const today = getTodayDateString();
    
    const updated = habits.map((h) => {
      if (h.id === habitId) {
        const wasCompleted = !!h.history[today];
        const nextHistory = { ...h.history, [today]: !wasCompleted };
        
        // Calculate new streak
        let nextStreak = h.streak;
        if (!wasCompleted) {
          nextStreak += 1;
        } else {
          nextStreak = Math.max(0, nextStreak - 1);
        }

        return {
          ...h,
          history: nextHistory,
          streak: nextStreak
        };
      }
      return h;
    });

    onUpdateHabits(updated);
  };

  const handleDeleteHabit = (id: string) => {
    onUpdateHabits(habits.filter((h) => h.id !== id));
  };

  // Math metrics
  const todayStr = getTodayDateString();
  const totalHabits = habits.length;
  const completedTodayCount = habits.filter((h) => h.history[todayStr]).length;
  const completionPercentage = totalHabits
    ? Math.round((completedTodayCount / totalHabits) * 100)
    : 0;

  // Streak metrics
  const maximumStreak = totalHabits
    ? Math.max(...habits.map((h) => h.streak), 0)
    : 0;

  return (
    <div className="space-y-8" id="habits-view-container">
      {/* Header and stats */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Focus Discipline & Habits</h1>
        <p className="text-zinc-400 text-xs mt-1">Consistency compounds. Keep daily or weekly disciplines alive to sharpen focus under fire.</p>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Completion percentage today */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase">TODAY'S COMPLETION</span>
            <span className="text-2xl font-bold text-white block">{completionPercentage}%</span>
          </div>
          <div className="p-3 bg-brand-yellow/10 text-brand-yellow rounded-lg">
            <Percent size={20} />
          </div>
        </div>

        {/* Total Disciplines */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase">TOTAL DISCIPLINES</span>
            <span className="text-2xl font-bold text-white block">{totalHabits}</span>
          </div>
          <div className="p-3 bg-brand-yellow/10 text-brand-yellow rounded-lg">
            <CheckCircle2 size={20} />
          </div>
        </div>

        {/* Max Active Streak */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase">LONGEST ACTIVE STREAK</span>
            <span className="text-2xl font-bold text-brand-yellow flex items-center gap-1">
              <Flame size={20} className="fill-brand-yellow animate-pulse" /> {maximumStreak} DAYS
            </span>
          </div>
          <div className="p-3 bg-brand-yellow/10 text-brand-yellow rounded-lg">
            <TrendingUp size={20} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Container (4 cols) */}
        <div className="lg:col-span-4 bg-dark-card border border-[#222] rounded-xl p-5 space-y-4">
          <h3 className="font-display font-bold text-base text-white border-b border-zinc-850 pb-2">
            Establish Habit Stacking
          </h3>

          <form onSubmit={handleAddHabit} className="space-y-4">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="habit-title">
                HABIT / SYSTEM DISCIPLINE
              </label>
              <input
                type="text"
                id="habit-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Skim 3 scientific research papers"
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none placeholder-zinc-700"
                required
              />
            </div>

            {/* Frequency */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="habit-freq">
                FREQUENCY
              </label>
              <div className="grid grid-cols-2 gap-2" id="habit-freq">
                <button
                  type="button"
                  onClick={() => setFrequency("Daily")}
                  className={`py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                    frequency === "Daily"
                      ? "bg-brand-yellow text-black border-brand-yellow"
                      : "bg-zinc-950 text-zinc-400 border-zinc-850 hover:text-white"
                  }`}
                >
                  DAILY
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency("Weekly")}
                  className={`py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                    frequency === "Weekly"
                      ? "bg-brand-yellow text-black border-brand-yellow"
                      : "bg-zinc-950 text-zinc-400 border-zinc-850 hover:text-white"
                  }`}
                >
                  WEEKLY
                </button>
              </div>
            </div>

            <button
              type="submit"
              id="habit-submit-btn"
              className="w-full py-2.5 mt-2 bg-brand-yellow text-black font-mono font-bold text-[10px] tracking-widest rounded-lg hover:bg-brand-yellow-hover flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus size={12} /> ESTABLISH DISCIPLINE
            </button>
          </form>
        </div>

        {/* Habits Checklist (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="text-xs font-mono font-semibold tracking-wider text-zinc-500 border-b border-[#111] pb-2 uppercase">
            ACTIVE SYSTEMS ({totalHabits})
          </div>

          {habits.length === 0 ? (
            <div className="bg-zinc-900/10 border border-dashed border-zinc-850 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                <CheckCircle2 size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Your discipline board is empty</h4>
                <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto">Stack simple, daily habits like 'Stretch for 5 minutes' or 'Write 10 lines of code' to ground your routine under fire.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {habits.map((habit) => {
                const isCompletedToday = !!habit.history[todayStr];
                
                return (
                  <div
                    key={habit.id}
                    id={`habit-item-${habit.id}`}
                    className={`bg-dark-card border border-zinc-850 rounded-xl p-5 flex items-center justify-between gap-4 hover:border-brand-yellow/20 transition-all duration-300 ${
                      isCompletedToday ? "border-brand-yellow/35 shadow-sm" : ""
                    }`}
                  >
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-[8px] font-mono text-zinc-400">
                          {habit.frequency.toUpperCase()}
                        </span>
                        
                        {habit.streak > 0 && (
                          <span className="text-[10px] font-mono text-brand-yellow flex items-center gap-0.5 font-bold">
                            <Flame size={12} className="fill-brand-yellow text-brand-yellow" />
                            {habit.streak} DAY STREAK
                          </span>
                        )}
                      </div>

                      <h4 className={`font-display font-bold text-sm text-white truncate ${
                        isCompletedToday ? "text-zinc-400" : ""
                      }`}>
                        {habit.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {/* Checkbox button */}
                      <button
                        onClick={() => handleToggleToday(habit.id)}
                        id={`habit-toggle-btn-${habit.id}`}
                        className={`p-1 rounded-full transition-all duration-250 ${
                          isCompletedToday
                            ? "text-brand-yellow bg-brand-yellow/10"
                            : "text-zinc-600 hover:text-white"
                        }`}
                        title={isCompletedToday ? "Undo Completion" : "Check Today"}
                      >
                        {isCompletedToday ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteHabit(habit.id)}
                        id={`habit-delete-btn-${habit.id}`}
                        className="text-zinc-600 hover:text-red-400 p-1.5 rounded hover:bg-zinc-900 transition-colors"
                        title="Delete discipline"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
