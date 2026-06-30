import React, { useState } from "react";
import { Task, PriorityLevel, TaskStatus } from "../types";
import { 
  Plus, Trash2, Edit2, CheckCircle2, ShieldAlert, Sparkles, 
  Clock, Calendar, AlertTriangle, Play, RefreshCw, X, ArrowDownWideNarrow, ListPlus,
  Briefcase, GraduationCap, User, Folder
} from "lucide-react";

interface TasksViewProps {
  tasks: Task[];
  onUpdateTasks: (tasks: Task[]) => void;
  onNavigateToAssistant?: () => void;
  onSetGeneratedSchedule?: (schedule: any) => void;
  onNavigateToCalendar?: () => void;
}

export default function TasksView({ 
  tasks, 
  onUpdateTasks, 
  onNavigateToAssistant,
  onSetGeneratedSchedule,
  onNavigateToCalendar
}: TasksViewProps) {
  // Task input states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState<PriorityLevel>("Medium");
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [space, setSpace] = useState("Work");
  const [customSpace, setCustomSpace] = useState("");

  // Edit states
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  
  // Filtering states
  const [filterSpace, setFilterSpace] = useState<string>("All");
  
  // AI processing states
  const [isPrioritizing, setIsPrioritizing] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [aiResultText, setAiResultText] = useState("");
  const [aiError, setAiError] = useState("");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalSpace = space === "Custom" ? customSpace.trim() || "Custom" : space;

    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      title: title.trim(),
      description: description.trim(),
      deadline: deadline || new Date(Date.now() + 86400000).toISOString().slice(0, 16), // default tomorrow
      priority,
      status: "Pending",
      estimatedMinutes: Number(estimatedMinutes) || 30,
      space: finalSpace
    };

    onUpdateTasks([...tasks, newTask]);
    
    // Reset fields
    setTitle("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
    setEstimatedMinutes(30);
    setSpace("Work");
    setCustomSpace("");
  };

  const handleStartEdit = (task: Task) => {
    setEditingTaskId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setDeadline(task.deadline);
    setPriority(task.priority);
    setEstimatedMinutes(task.estimatedMinutes);
    if (task.space) {
      if (["Work", "Study", "Personal"].includes(task.space)) {
        setSpace(task.space);
        setCustomSpace("");
      } else {
        setSpace("Custom");
        setCustomSpace(task.space);
      }
    } else {
      setSpace("Work");
      setCustomSpace("");
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !editingTaskId) return;

    const finalSpace = space === "Custom" ? customSpace.trim() || "Custom" : space;

    const updated = tasks.map((t) => {
      if (t.id === editingTaskId) {
        return {
          ...t,
          title: title.trim(),
          description: description.trim(),
          deadline: deadline || t.deadline,
          priority,
          estimatedMinutes: Number(estimatedMinutes) || 30,
          space: finalSpace
        };
      }
      return t;
    });

    onUpdateTasks(updated);
    setEditingTaskId(null);

    // Reset input fields
    setTitle("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
    setEstimatedMinutes(30);
    setSpace("Work");
    setCustomSpace("");
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setTitle("");
    setDescription("");
    setDeadline("");
    setPriority("Medium");
    setEstimatedMinutes(30);
    setSpace("Work");
    setCustomSpace("");
  };

  const handleDeleteTask = (id: string) => {
    onUpdateTasks(tasks.filter((t) => t.id !== id));
  };

  const handleToggleComplete = (task: Task) => {
    const updated = tasks.map((t) => {
      if (t.id === task.id) {
        const nextStatus: TaskStatus = t.status === "Completed" ? "Pending" : "Completed";
        return { ...t, status: nextStatus };
      }
      return t;
    });
    onUpdateTasks(updated);
  };

  // Trigger Gemini dynamic triage via server-side API!
  const handleAiPrioritize = async () => {
    if (tasks.length === 0) {
      setAiError("You have no tasks to analyze. Please add a few tasks first!");
      return;
    }

    setIsPrioritizing(true);
    setAiError("");
    setAiResultText("");

    try {
      const response = await fetch("/api/ai/prioritize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks })
      });

      if (!response.ok) {
        throw new Error("Triage center returned an error. Make sure your Gemini API Key is configured.");
      }

      const data = await response.json();
      
      if (data.prioritizedTasks && Array.isArray(data.prioritizedTasks)) {
        // Reorder tasks based on prioritizedTasks suggestions
        const newOrderedTasks: Task[] = [];
        
        // Match original tasks
        data.prioritizedTasks.forEach((pTask: any) => {
          // Find original by matching titles (or close approximations)
          const original = tasks.find(
            t => t.title.toLowerCase().trim() === pTask.title.toLowerCase().trim()
          );

          if (original) {
            newOrderedTasks.push({
              ...original,
              priority: pTask.aiPriority.charAt(0) + pTask.aiPriority.slice(1).toLowerCase() as PriorityLevel,
              aiUrgencyScore: pTask.urgencyScore,
              aiTacticalStrategy: pTask.tacticalStrategy,
              aiQuickWinTimer: pTask.quickWinTimer
            });
          }
        });

        // Append any remaining tasks that the AI missed
        tasks.forEach(t => {
          if (!newOrderedTasks.find(nt => nt.id === t.id)) {
            newOrderedTasks.push(t);
          }
        });

        onUpdateTasks(newOrderedTasks);
        setAiResultText(data.reasoning || "Workload triaged successfully! Alarms prioritized.");
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Priority triage broadcast failed.");
    } finally {
      setIsPrioritizing(false);
    }
  };

  // Dynamic hourly schedule blocking utilizing Gemini!
  const handleDraftSchedule = async () => {
    if (tasks.length === 0) {
      setAiError("Please input active tasks to create an hourly schedule blocking routine.");
      return;
    }

    setIsScheduling(true);
    setAiError("");

    try {
      const response = await fetch("/api/ai/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          tasks: tasks.filter(t => t.status !== "Completed"),
          dayContext: "Intense crunch day with high pressure"
        })
      });

      if (!response.ok) {
        throw new Error("Unable to formulate a schedule block at this time. Check API keys.");
      }

      const scheduleData = await response.json();
      if (onSetGeneratedSchedule) {
        onSetGeneratedSchedule(scheduleData);
        if (onNavigateToCalendar) {
          onNavigateToCalendar();
        }
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Failed to broadcast scheduling request.");
    } finally {
      setIsScheduling(false);
    }
  };

  // Get unique custom spaces dynamically
  const allUniqueSpaces = Array.from(new Set(tasks.map((t) => t.space).filter(Boolean))) as string[];
  const filterSpaces = ["All", "Work", "Study", "Personal", ...allUniqueSpaces.filter((s) => !["Work", "Study", "Personal"].includes(s))];
  const filteredTasks = tasks.filter((t) => filterSpace === "All" || t.space === filterSpace);

  return (
    <div className="space-y-8" id="tasks-view-container">
      {/* Header and Quick stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-900 pb-5">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Emergency Task Center</h1>
          <p className="text-zinc-400 text-xs mt-1">Dump your impending tasks and activate the AI triage unit to reorder them.</p>
        </div>

        {/* AI Action Hub */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleAiPrioritize}
            disabled={isPrioritizing || tasks.length === 0}
            className="px-4 py-2.5 bg-brand-yellow text-black hover:bg-brand-yellow-hover font-mono font-bold text-xs rounded-lg flex items-center gap-2 transition-all duration-300 glow-yellow disabled:opacity-50"
          >
            {isPrioritizing ? (
              <>
                <RefreshCw size={13} className="animate-spin" />
                AI TRIAGING WORKLOAD...
              </>
            ) : (
              <>
                <Sparkles size={13} className="fill-black" />
                AI EMERGENCY TRIAGE
              </>
            )}
          </button>

          <button
            onClick={handleDraftSchedule}
            disabled={isScheduling || tasks.length === 0}
            className="px-4 py-2.5 bg-zinc-900 border border-zinc-800 text-white hover:border-brand-yellow hover:text-brand-yellow font-mono font-bold text-xs rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
          >
            {isScheduling ? (
              <>
                <RefreshCw size={13} className="animate-spin" />
                BUILDING SCHEDULE...
              </>
            ) : (
              <>
                <Clock size={13} />
                DRAFT AI SCHEDULE
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI Reasoning Insight Bar */}
      {aiResultText && (
        <div className="bg-brand-yellow/5 border border-brand-yellow/20 p-4 rounded-xl text-xs leading-relaxed text-zinc-300 animate-in fade-in duration-300 relative flex items-start gap-2.5">
          <Sparkles size={16} className="text-brand-yellow shrink-0 mt-0.5" />
          <div>
            <span className="font-mono font-bold text-brand-yellow block mb-1 uppercase tracking-wide">AI Triage Directive:</span>
            <p className="font-light">"{aiResultText}"</p>
          </div>
          <button onClick={() => setAiResultText("")} className="absolute top-2 right-2 text-zinc-500 hover:text-white">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Dynamic Alerts */}
      {aiError && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-start gap-2.5">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <div>
            <span className="font-mono font-bold block mb-0.5">Triage Broadcast Aborted</span>
            <p className="font-light">{aiError}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Container (4 columns on lg) */}
        <div className="lg:col-span-4 bg-dark-card border border-[#222] rounded-xl p-5 space-y-4">
          <h3 className="font-display font-bold text-base text-white border-b border-zinc-850 pb-2 flex items-center gap-2">
            <ListPlus size={16} className="text-brand-yellow" />
            {editingTaskId ? "Edit Target Task" : "Dump New Task"}
          </h3>

          <form onSubmit={editingTaskId ? handleSaveEdit : handleAddTask} className="space-y-4">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="task-title">
                TASK NAME
              </label>
              <input
                type="text"
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Implement OAuth API endpoints"
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none placeholder-zinc-700"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="task-description">
                CRITICAL DETAILS (DESC)
              </label>
              <textarea
                id="task-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="List keys, constraints, or what's blocked..."
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none placeholder-zinc-700"
              />
            </div>

            {/* Deadline */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="task-deadline">
                CRITICAL TIMELINE (DEADLINE)
              </label>
              <input
                type="datetime-local"
                id="task-deadline"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            {/* Workspace Space Picker */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-zinc-400 block">
                ASSIGN WORKSPACE SPACE
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { name: "Work", label: "Work", icon: <Briefcase size={12} /> },
                  { name: "Study", label: "Study", icon: <GraduationCap size={12} /> },
                  { name: "Personal", label: "Personal", icon: <User size={12} /> },
                  { name: "Custom", label: "Custom", icon: <Folder size={12} /> },
                ].map((s) => {
                  const isSelected = space === s.name;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setSpace(s.name)}
                      className={`py-2 px-1 rounded-lg border text-[10px] font-mono font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                        isSelected 
                          ? "bg-brand-yellow/10 border-brand-yellow text-brand-yellow" 
                          : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-zinc-200 hover:border-zinc-750"
                      }`}
                    >
                      {s.icon}
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Space input */}
              {space === "Custom" && (
                <input
                  type="text"
                  value={customSpace}
                  onChange={(e) => setCustomSpace(e.target.value)}
                  placeholder="Enter custom space name..."
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none placeholder-zinc-700 mt-2 animate-in slide-in-from-top-1 duration-200"
                  required
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Priority */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="task-priority">
                  PRIORITY ALARM
                </label>
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-2 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Low">🟢 Low</option>
                  <option value="Medium">🟡 Medium</option>
                  <option value="High">🔴 High</option>
                  <option value="Critical">⚡ Critical</option>
                </select>
              </div>

              {/* Estimated Minutes */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-zinc-400 block" htmlFor="task-duration">
                  SPRINT MINS (EST)
                </label>
                <input
                  type="number"
                  id="task-duration"
                  min={5}
                  max={480}
                  step={5}
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              {editingTaskId ? (
                <>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-brand-yellow text-black font-mono font-bold text-[10px] rounded-lg hover:bg-brand-yellow-hover"
                  >
                    SAVE CHANGES
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-3.5 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-lg hover:text-white"
                  >
                    CANCEL
                  </button>
                </>
              ) : (
                <button
                  type="submit"
                  id="add-task-submit-btn"
                  className="w-full py-2.5 bg-brand-yellow text-black font-mono font-bold text-[10px] tracking-widest rounded-lg hover:bg-brand-yellow-hover flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus size={12} /> ADD TO LIST
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Tasks List Container (8 columns on lg) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono font-semibold tracking-wider text-zinc-500 border-b border-[#111] pb-2 gap-2">
            <span>ACTIVE WORKLOAD ({tasks.length})</span>
            <span>REORDERED BY AI DEADLINE IMPACT</span>
          </div>

          {/* Space Filter Tabs */}
          {tasks.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {filterSpaces.map((s) => {
                const isSelected = filterSpace === s;
                const count = s === "All" ? tasks.length : tasks.filter(t => t.space === s).length;
                
                let icon = <Folder size={11} />;
                let activeColor = "bg-brand-yellow/10 text-brand-yellow border-brand-yellow/30";
                if (s === "All") {
                  icon = <ListPlus size={11} />;
                } else if (s === "Work") {
                  icon = <Briefcase size={11} />;
                  activeColor = "bg-blue-500/10 text-blue-400 border-blue-500/40";
                } else if (s === "Study") {
                  icon = <GraduationCap size={11} />;
                  activeColor = "bg-indigo-500/10 text-indigo-400 border-indigo-500/40";
                } else if (s === "Personal") {
                  icon = <User size={11} />;
                  activeColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/40";
                }

                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setFilterSpace(s)}
                    className={`px-3 py-1.5 rounded-lg border text-[11px] font-mono font-bold flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                      isSelected 
                        ? activeColor
                        : "bg-dark-card border-zinc-850 text-zinc-400 hover:text-white hover:border-zinc-750"
                    }`}
                  >
                    {icon}
                    <span>{s.toUpperCase()} ({count})</span>
                  </button>
                );
              })}
            </div>
          )}

          {tasks.length === 0 ? (
            <div className="bg-zinc-900/10 border border-dashed border-zinc-850 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                <ShieldAlert size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">Your urgent queue is clean</h4>
                <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto">Dump tasks on the left, then click 'AI EMERGENCY TRIAGE' above to calculate a perfect game-plan.</p>
              </div>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="bg-zinc-900/10 border border-dashed border-zinc-850 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                <Folder size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-white">No tasks in {filterSpace} Space</h4>
                <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto">Select another Space filter or create tasks assigned to this Space.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredTasks.map((task, idx) => {
                const isCompleted = task.status === "Completed";
                const isCritical = task.priority === "Critical";
                const isHigh = task.priority === "High";

                return (
                  <div
                    key={task.id}
                    id={`task-item-${task.id}`}
                    className={`bg-dark-card border rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 hover:border-brand-yellow/20 relative overflow-hidden ${
                      isCompleted ? "opacity-45 border-zinc-900" : isCritical ? "border-red-500/20" : "border-zinc-850"
                    }`}
                  >
                    {/* Alarms background accents for Critical */}
                    {!isCompleted && isCritical && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-red-500" />
                    )}
                    {!isCompleted && isHigh && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-amber-500" />
                    )}
                    {!isCompleted && !isCritical && !isHigh && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-zinc-800" />
                    )}

                    {/* Task Info & AI Advice */}
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Title */}
                        <h4 className={`font-display font-bold text-sm text-white truncate ${isCompleted ? "line-through text-zinc-500" : ""}`}>
                          {task.title}
                        </h4>

                        {/* Priority alarm badge */}
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-extrabold border ${
                          isCompleted
                            ? "bg-zinc-900 border-zinc-800 text-zinc-500"
                            : isCritical
                            ? "bg-red-500/10 border-red-500/20 text-red-400"
                            : isHigh
                            ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                            : "bg-zinc-900 border-zinc-850 text-zinc-400"
                        }`}>
                          {task.priority.toUpperCase()}
                        </span>

                        {/* Space Badge */}
                        {task.space && (
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold border flex items-center gap-1 ${
                            task.space === "Work"
                              ? "bg-blue-500/10 border-blue-500/25 text-blue-400"
                              : task.space === "Study"
                              ? "bg-indigo-500/10 border-indigo-500/25 text-indigo-400"
                              : task.space === "Personal"
                              ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400"
                              : "bg-amber-500/10 border-amber-500/25 text-amber-400"
                          }`}>
                            {task.space === "Work" ? (
                              <Briefcase size={9} />
                            ) : task.space === "Study" ? (
                              <GraduationCap size={9} />
                            ) : task.space === "Personal" ? (
                              <User size={9} />
                            ) : (
                              <Folder size={9} />
                            )}
                            {task.space.toUpperCase()}
                          </span>
                        )}

                        {/* AI Urgency percentage meter */}
                        {task.aiUrgencyScore !== undefined && !isCompleted && (
                          <span className="px-2 py-0.5 bg-brand-yellow/10 border border-brand-yellow/20 rounded text-[9px] font-mono text-brand-yellow font-bold">
                            URGENCY: {task.aiUrgencyScore}%
                          </span>
                        )}
                        
                        {/* Sprint Duration badge */}
                        <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-850 rounded text-[9px] font-mono text-zinc-400 flex items-center gap-1">
                          <Clock size={10} />
                          {task.estimatedMinutes}M SPRINT
                        </span>
                      </div>

                      {/* Description */}
                      {task.description && (
                        <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-2xl">
                          {task.description}
                        </p>
                      )}

                      {/* AI Tactical Suggestion Bubble */}
                      {task.aiTacticalStrategy && !isCompleted && (
                        <div className="mt-2 bg-zinc-950 border border-[#222] p-3 rounded-lg text-[11px] leading-relaxed text-zinc-300 italic font-light flex items-start gap-2">
                          <Sparkles size={12} className="text-brand-yellow shrink-0 mt-0.5" />
                          <div>
                            <span className="font-mono text-brand-yellow font-semibold not-italic block uppercase text-[8px] tracking-wide mb-0.5">
                              TACTICAL SPRINT STRATEGY:
                            </span>
                            "{task.aiTacticalStrategy}"
                          </div>
                        </div>
                      )}

                      {/* Deadline time tag */}
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 mt-2">
                        <Calendar size={11} />
                        <span>Deadline: {new Date(task.deadline).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Action Panel */}
                    <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center border-t border-[#111] md:border-t-0 pt-3.5 md:pt-0">
                      {/* Toggle Complete */}
                      <button
                        onClick={() => handleToggleComplete(task)}
                        id={`task-complete-btn-${task.id}`}
                        className={`p-2 rounded-lg border transition-all ${
                          isCompleted
                            ? "bg-zinc-900 border-zinc-800 text-brand-yellow"
                            : "bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-brand-yellow hover:border-brand-yellow/30"
                        }`}
                        title={isCompleted ? "Mark Pending" : "Mark Completed"}
                      >
                        <CheckCircle2 size={16} />
                      </button>

                      {/* Edit */}
                      <button
                        onClick={() => handleStartEdit(task)}
                        id={`task-edit-btn-${task.id}`}
                        disabled={isCompleted}
                        className="p-2 bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white rounded-lg hover:border-zinc-700 disabled:opacity-40"
                        title="Edit Details"
                      >
                        <Edit2 size={15} />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        id={`task-delete-btn-${task.id}`}
                        className="p-2 bg-zinc-950 border border-zinc-850 text-zinc-500 hover:text-red-400 rounded-lg hover:border-red-500/20"
                        title="Delete Task"
                      >
                        <Trash2 size={15} />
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
