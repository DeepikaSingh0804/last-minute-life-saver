import React, { useState } from "react";
import { Goal } from "../types";
import { 
  Plus, Trash2, Target, Trophy, Award, TrendingUp, Calendar, AlertCircle
} from "lucide-react";

interface GoalsViewProps {
  goals: Goal[];
  onUpdateGoals: (goals: Goal[]) => void;
}

export default function GoalsView({ goals, onUpdateGoals }: GoalsViewProps) {
  // Goal Input states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [category, setCategory] = useState("Work");

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newGoal: Goal = {
      id: Math.random().toString(36).substring(2, 9),
      title: title.trim(),
      description: description.trim(),
      targetDate: targetDate || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10), // default 2 weeks
      progress: 0,
      category
    };

    onUpdateGoals([...goals, newGoal]);
    setTitle("");
    setDescription("");
    setTargetDate("");
    setCategory("Work");
  };

  const handleUpdateProgress = (id: string, value: number) => {
    onUpdateGoals(
      goals.map((g) => (g.id === id ? { ...g, progress: Math.min(100, Math.max(0, value)) } : g))
    );
  };

  const handleDeleteGoal = (id: string) => {
    onUpdateGoals(goals.filter((g) => g.id !== id));
  };

  // Math stats
  const totalGoals = goals.length;
  const completedGoals = goals.filter((g) => g.progress === 100).length;
  const activeGoals = totalGoals - completedGoals;
  const averageProgress = totalGoals
    ? Math.round(goals.reduce((acc, curr) => acc + curr.progress, 0) / totalGoals)
    : 0;

  return (
    <div className="space-y-8" id="goals-view-container">
      {/* Header and stats cards */}
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Milestones & Goals</h1>
        <p className="text-zinc-400 text-xs mt-1">Set medium-to-long term milestones to direct your tactical focus sprints.</p>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-4 flex items-center space-x-3">
          <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow rounded-lg shrink-0">
            <Target size={18} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase">TOTAL GOALS</span>
            <span className="text-xl font-bold text-white">{totalGoals}</span>
          </div>
        </div>

        {/* Average Progress */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-4 flex items-center space-x-3">
          <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow rounded-lg shrink-0">
            <TrendingUp size={18} />
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase">AVG PROGRESS</span>
            <span className="text-xl font-bold text-white">{averageProgress}%</span>
          </div>
        </div>

        {/* Active */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-4 flex items-center space-x-3">
          <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow rounded-lg shrink-0">
            <AlertCircle size={18} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase">ACTIVE SPRINTING</span>
            <span className="text-xl font-bold text-white">{activeGoals}</span>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-dark-card border border-zinc-850 rounded-xl p-4 flex items-center space-x-3">
          <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow rounded-lg shrink-0">
            <Trophy size={18} />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-zinc-500 block uppercase">COMPLETED</span>
            <span className="text-xl font-bold text-white">{completedGoals}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Container (4 cols) */}
        <div className="lg:col-span-4 bg-dark-card border border-[#222] rounded-xl p-5 space-y-4">
          <h3 className="font-display font-bold text-base text-white border-b border-zinc-850 pb-2">
            Establish Milestone
          </h3>

          <form onSubmit={handleAddGoal} className="space-y-4">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="goal-title">
                GOAL / MILESTONE NAME
              </label>
              <input
                type="text"
                id="goal-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Complete AWS cert exam prep"
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none placeholder-zinc-700"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="goal-description">
                STRATEGIC PURPOSE (DESC)
              </label>
              <textarea
                id="goal-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Why does this matter? What's the payload?"
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none placeholder-zinc-700"
              />
            </div>

            {/* Target Date */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="goal-target">
                TARGET DEADLINE DATE
              </label>
              <input
                type="date"
                id="goal-target"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="goal-category">
                CLASSIFICATION
              </label>
              <select
                id="goal-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-2 py-2 text-xs text-white focus:outline-none"
              >
                <option value="Work">💼 Work Deliverable</option>
                <option value="Study">🎓 Academic Exam</option>
                <option value="Health">💪 Health & Vitality</option>
                <option value="Personal">🔑 Personal Project</option>
              </select>
            </div>

            <button
              type="submit"
              id="goal-submit-btn"
              className="w-full py-2.5 mt-2 bg-brand-yellow text-black font-mono font-bold text-[10px] tracking-widest rounded-lg hover:bg-brand-yellow-hover flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus size={12} /> INITIALIZE GOAL
            </button>
          </form>
        </div>

        {/* Goals List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="text-xs font-mono font-semibold tracking-wider text-zinc-500 border-b border-[#111] pb-2 uppercase">
            ACTIVE MILESTONES ({goals.length})
          </div>

          {goals.length === 0 ? (
            <div className="bg-zinc-900/10 border border-dashed border-zinc-850 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                <Target size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">No active milestones defined</h4>
                <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto">Establish structural milestones to anchor your day-to-day focus sprints. Add a goal to start.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map((goal) => {
                const isDone = goal.progress === 100;
                
                return (
                  <div
                    key={goal.id}
                    id={`goal-item-${goal.id}`}
                    className={`bg-dark-card border border-zinc-850 rounded-xl p-5 hover:border-brand-yellow/20 transition-all duration-300 flex flex-col justify-between space-y-4 relative overflow-hidden ${
                      isDone ? "opacity-55 border-zinc-900" : ""
                    }`}
                  >
                    {/* Completion corner ribbon */}
                    {isDone && (
                      <div className="absolute top-0 right-0 bg-brand-yellow text-black text-[8px] font-mono font-bold px-2.5 py-0.5 rounded-bl">
                        COMPLETED
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        {/* Category badge */}
                        <span className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-[9px] font-mono text-zinc-400">
                          {goal.category.toUpperCase()}
                        </span>

                        <button
                          onClick={() => handleDeleteGoal(goal.id)}
                          id={`goal-delete-btn-${goal.id}`}
                          className="text-zinc-600 hover:text-red-400 p-1 rounded hover:bg-zinc-900 transition-colors"
                          title="Delete goal"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {/* Name */}
                      <h4 className={`font-display font-bold text-sm text-white ${isDone ? "line-through text-zinc-500" : ""}`}>
                        {goal.title}
                      </h4>

                      {/* Desc */}
                      {goal.description && (
                        <p className="text-xs text-zinc-400 font-light leading-relaxed truncate">
                          {goal.description}
                        </p>
                      )}
                    </div>

                    {/* Progress slider tracker */}
                    <div className="space-y-2 pt-2 border-t border-[#1a1a1a]">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-zinc-500 flex items-center gap-1">
                          <Calendar size={10} />
                          Target: {goal.targetDate}
                        </span>
                        <span className="text-brand-yellow font-bold">{goal.progress}%</span>
                      </div>

                      {/* Visual progress slider */}
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={goal.progress}
                          onChange={(e) => handleUpdateProgress(goal.id, Number(e.target.value))}
                          id={`goal-range-${goal.id}`}
                          className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
                        />
                      </div>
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
