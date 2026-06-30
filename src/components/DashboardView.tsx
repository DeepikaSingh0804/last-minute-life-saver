import React, { useState, useEffect } from "react";
import { Task, Goal, Habit, ChatMessage } from "../types";
import { 
  LayoutDashboard, ListTodo, Calendar as CalendarIcon, Target, Compass, 
  Terminal, Settings as SettingsIcon, Menu, X, ShieldAlert, Sparkles, 
  Flame, Clock, CheckCircle2, TrendingUp, ChevronRight, LogOut, Info, RotateCcw,
  Home, DollarSign, Mail
} from "lucide-react";

// Sub-views
import TasksView from "./TasksView";
import CalendarView from "./CalendarView";
import GoalsView from "./GoalsView";
import HabitsView from "./HabitsView";
import AiAssistantView from "./AiAssistantView";

interface DashboardViewProps {
  user: { email: string; name: string };
  onLogout: () => void;
  onNavigate: (view: string) => void;
  tasks: Task[];
  onUpdateTasks: (tasks: Task[]) => void;
  goals: Goal[];
  onUpdateGoals: (goals: Goal[]) => void;
  habits: Habit[];
  onUpdateHabits: (habits: Habit[]) => void;
  chatHistory: ChatMessage[];
  onUpdateChatHistory: (history: ChatMessage[]) => void;
  generatedSchedule: any;
  onSetGeneratedSchedule: (schedule: any) => void;
}

export default function DashboardView({
  user,
  onLogout,
  onNavigate,
  tasks,
  onUpdateTasks,
  goals,
  onUpdateGoals,
  habits,
  onUpdateHabits,
  chatHistory,
  onUpdateChatHistory,
  generatedSchedule,
  onSetGeneratedSchedule
}: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "tasks" | "calendar" | "goals" | "habits" | "assistant" | "settings">("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Support deep-linking to tabs from page-based Next.js route redirection
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam && ["overview", "tasks", "calendar", "goals", "habits", "assistant", "settings"].includes(tabParam)) {
        setActiveTab(tabParam as any);
      }
    }
  }, []);

  // Update clock every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { id: "overview", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
    { id: "tasks", label: "Tasks Center", icon: <ListTodo size={16} /> },
    { id: "calendar", label: "Focus Calendar", icon: <CalendarIcon size={16} /> },
    { id: "goals", label: "Milestones", icon: <Target size={16} /> },
    { id: "habits", label: "Habit Stacks", icon: <Compass size={16} /> },
    { id: "assistant", label: "AI Terminal", icon: <Terminal size={16} /> },
    { id: "settings", label: "System Config", icon: <SettingsIcon size={16} /> }
  ] as const;

  const handleTabChange = (tabId: typeof activeTab) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  // Calculations for Widgets
  const pendingTasks = tasks.filter(t => t.status !== "Completed");
  const completedTasks = tasks.filter(t => t.status === "Completed");

  // Dynamic Productivity Score Calculation
  // ratio = (completed_tasks + checked_habits_today + completed_goals_weight) / (total_tasks + total_habits + total_goals)
  const todayStr = new Date().toISOString().slice(0, 10);
  const checkedHabitsToday = habits.filter(h => h.history[todayStr]).length;
  const completedGoals = goals.filter(g => g.progress === 100).length;

  const denominator = tasks.length + habits.length + goals.length;
  const numerator = completedTasks.length + checkedHabitsToday + completedGoals;
  const rawScore = denominator > 0 ? Math.round((numerator / denominator) * 100) : 78; // 78% is an excellent baseline
  const productivityScore = Math.max(10, Math.min(100, rawScore));

  // Sorted upcoming deadlines list
  const upcomingDeadlines = [...tasks]
    .filter(t => t.status !== "Completed")
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 3);

  // Settings mock toggle
  const [themeMode, setThemeMode] = useState("Amber Yellow Cyber");
  const [notificationState, setNotificationState] = useState(true);

  // Mock seed helper to load demo data instantly!
  const loadDemoData = () => {
    const demoTasks: Task[] = [
      {
        id: "demo-1",
        title: "Review Server Container Ingress",
        description: "Verify Express port 3000 routes are serving static assets correctly under production environment.",
        deadline: new Date(Date.now() + 1.5 * 3600000).toISOString().slice(0, 16), // 1.5 hours from now
        priority: "Critical",
        status: "In Progress",
        estimatedMinutes: 45,
        aiUrgencyScore: 95,
        aiTacticalStrategy: "Validate Express PORT configurations first. Re-bundle standard CommonJS with esbuild if paths crash."
      },
      {
        id: "demo-2",
        title: "Submit React UI Mockups to Client",
        description: "Clean up dashboard widgets, colors, typography, and fix any broken navigation buttons.",
        deadline: new Date(Date.now() + 6 * 3600000).toISOString().slice(0, 16), // 6 hours from now
        priority: "High",
        status: "Pending",
        estimatedMinutes: 60,
        aiUrgencyScore: 82,
        aiTacticalStrategy: "Focus purely on typography (Space Grotesk pairings) and responsive padding. Do not add unrequested menu tabs."
      },
      {
        id: "demo-3",
        title: "Read Gemini GenAI Integration Guide",
        description: "Study how @google/genai maps roles, uses model aliases, and handles stream chunks.",
        deadline: new Date(Date.now() + 24 * 3600000).toISOString().slice(0, 16), // tomorrow
        priority: "Medium",
        status: "Pending",
        estimatedMinutes: 30,
        aiUrgencyScore: 48,
        aiTacticalStrategy: "Skim the model definition block in SKILL.md. Keep process.env server-side only."
      }
    ];

    const demoGoals: Goal[] = [
      {
        id: "dg-1",
        title: "Master TypeScript Clean Code",
        description: "Adopt type assertions, avoid 'any' definitions, and declare modular schemas early.",
        targetDate: new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10), // 10 days
        progress: 60,
        category: "Study"
      },
      {
        id: "dg-2",
        title: "Complete Startup Rescue Build",
        description: "Deploy polished hackathon template to Cloud Run sandbox.",
        targetDate: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10), // 2 days
        progress: 80,
        category: "Work"
      }
    ];

    const demoHabits: Habit[] = [
      {
        id: "dh-1",
        title: "Do 5-minute raw skeleton drafts",
        frequency: "Daily",
        streak: 5,
        history: { [todayStr]: true }
      },
      {
        id: "dh-2",
        title: "Skim technical guidelines",
        frequency: "Daily",
        streak: 12,
        history: { [todayStr]: false }
      }
    ];

    onUpdateTasks(demoTasks);
    onUpdateGoals(demoGoals);
    onUpdateHabits(demoHabits);
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col lg:flex-row text-white" id="dashboard-main-wrapper">
      {/* Mobile Top Bar */}
      <header className="lg:hidden h-16 border-b border-zinc-900 bg-[#0c0c0c] flex items-center justify-between px-4 z-40 shrink-0">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-brand-yellow text-black rounded">
            <ShieldAlert size={16} />
          </div>
          <span className="font-display font-bold text-sm tracking-tight">
            LAST-MINUTE <span className="text-brand-yellow">LIFE SAVER</span>
          </span>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-zinc-950 border border-zinc-850 rounded text-zinc-400 hover:text-white"
          id="mobile-sidebar-toggle"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Sidebar Layout */}
      <aside className={`fixed lg:sticky top-0 bottom-0 left-0 w-64 bg-[#0c0c0c] border-r border-[#1a1a1a] p-5 flex flex-col justify-between z-50 transform lg:transform-none transition-transform duration-300 lg:h-screen ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}>
        <div className="space-y-8">
          {/* Sidebar Brand header */}
          <div className="flex items-center space-x-2 pb-2 border-b border-zinc-900 lg:flex">
            <div className="p-1.5 bg-brand-yellow text-black rounded">
              <ShieldAlert size={18} className="stroke-[2.5]" />
            </div>
            <span className="font-display font-extrabold text-sm tracking-tight text-white">
              LAST-MINUTE
              <span className="text-brand-yellow block text-xs font-mono font-bold tracking-widest mt-0.5">LIFE SAVER</span>
            </span>
          </div>

          {/* User badge */}
          <div className="p-3.5 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-brand-yellow/10 text-brand-yellow border border-brand-yellow/20 flex items-center justify-center font-mono font-bold text-sm">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-white block truncate">{user.name}</span>
              <span className="text-[10px] font-mono text-zinc-500 block truncate">{user.email}</span>
            </div>
          </div>

          {/* Sidebar Menu Navigation */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-tab-${item.id}`}
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider transition-all ${
                    isActive
                      ? "bg-brand-yellow text-black glow-yellow font-extrabold"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {item.icon}
                  <span>{item.label.toUpperCase()}</span>
                </button>
              );
            })}
          </nav>

          {/* Website Explore Pages */}
          <div className="pt-4 border-t border-zinc-900/80 space-y-1">
            <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-widest block px-2.5 mb-1.5">EXPLORE PAGES</span>
            <button
              onClick={() => onNavigate("home")}
              className="w-full flex items-center space-x-3 px-3.5 py-2 rounded-lg text-xs font-mono font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Home size={14} />
              <span>WEBSITE HOME</span>
            </button>
            <button
              onClick={() => onNavigate("features")}
              className="w-full flex items-center space-x-3 px-3.5 py-2 rounded-lg text-xs font-mono font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Compass size={14} />
              <span>FEATURES</span>
            </button>
            <button
              onClick={() => onNavigate("pricing")}
              className="w-full flex items-center space-x-3 px-3.5 py-2 rounded-lg text-xs font-mono font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <DollarSign size={14} />
              <span>PRICING PLANS</span>
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="w-full flex items-center space-x-3 px-3.5 py-2 rounded-lg text-xs font-mono font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Info size={14} />
              <span>ABOUT MANIFESTO</span>
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="w-full flex items-center space-x-3 px-3.5 py-2 rounded-lg text-xs font-mono font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Mail size={14} />
              <span>SECURE CONTACT</span>
            </button>
          </div>
        </div>

        {/* Sidebar Footer Logout */}
        <div className="pt-4 border-t border-zinc-900 space-y-3">
          <button
            onClick={onLogout}
            id="sidebar-logout"
            className="w-full flex items-center space-x-2 text-zinc-500 hover:text-brand-yellow font-mono text-[10px] font-bold tracking-wider py-1.5 transition-colors"
          >
            <LogOut size={14} />
            <span>CONNECT SESSION OUT</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden" 
        />
      )}

      {/* Main Container Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto max-h-screen">
        {/* Dynamic Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-zinc-950 border border-zinc-900 p-4 rounded-xl shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
              SYSTEM PORT ACTIVE WORKSPACE
            </span>
          </div>

          {/* UTC Clock & Time indicators */}
          <div className="flex items-center space-x-5 font-mono text-[10px] text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Clock size={12} className="text-brand-yellow" />
              <span>CURRENT LOCAL: {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div className="hidden md:block">
              <span>TARGET INGRESS: PORT 3000</span>
            </div>
          </div>
        </div>

        {/* ACTIVE SUBVIEWS LOADING */}
        <div className="animate-in fade-in duration-300">
          {/* 1. OVERVIEW DASHBOARD */}
          {activeTab === "overview" && (
            <div className="space-y-8" id="overview-tab-view">
              {/* Welcome text */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-5">
                <div>
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-glowing">
                    Welcome back, <span className="text-brand-yellow">{user.name}</span>.
                  </h1>
                  <p className="text-zinc-400 text-xs mt-1">
                    Impending deadlines: {pendingTasks.length} active. We are standing by with tactical Gemini triage capabilities.
                  </p>
                </div>

                {tasks.length === 0 && (
                  <button
                    onClick={loadDemoData}
                    id="load-demo-data-btn"
                    className="px-4 py-2 bg-zinc-900 border border-zinc-800 text-brand-yellow hover:border-brand-yellow/30 font-mono text-xs font-bold rounded-lg flex items-center gap-2 transition-colors shrink-0"
                  >
                    <RotateCcw size={13} />
                    LOAD EMERGENCY PRESETS
                  </button>
                )}
              </div>

              {/* Grid block of widgets */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                {/* Score donut (4 cols) */}
                <div className="md:col-span-4 bg-dark-card border border-zinc-850 p-6 rounded-xl flex flex-col justify-between relative overflow-hidden h-full">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                    <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase">PRODUCTIVITY STATUS</span>
                    <TrendingUp size={14} className="text-brand-yellow" />
                  </div>

                  <div className="flex flex-col items-center py-4 space-y-4">
                    {/* Visual meter circle */}
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="absolute w-full h-full transform -rotate-90">
                        {/* Background circle */}
                        <circle
                          cx="56"
                          cy="56"
                          r="48"
                          className="stroke-zinc-850"
                          strokeWidth="8"
                          fill="transparent"
                        />
                        {/* Progress circle */}
                        <circle
                          cx="56"
                          cy="56"
                          r="48"
                          className="stroke-brand-yellow transition-all duration-1000"
                          strokeWidth="8"
                          strokeDasharray={2 * Math.PI * 48}
                          strokeDashoffset={2 * Math.PI * 48 * (1 - productivityScore / 100)}
                          strokeLinecap="round"
                          fill="transparent"
                        />
                      </svg>
                      {/* Inner text score */}
                      <span className="font-display font-extrabold text-2xl text-white text-glow">
                        {productivityScore}%
                      </span>
                    </div>

                    <div className="text-center">
                      <h4 className="text-xs font-bold text-white uppercase">Discipline Score</h4>
                      <p className="text-[10px] text-zinc-500 font-light mt-0.5 max-w-45 mx-auto">Calculated from total completed tasks, checked habits, and milestone goals.</p>
                    </div>
                  </div>
                </div>

                {/* Today's active tasks (5 cols) */}
                <div className="md:col-span-5 bg-dark-card border border-zinc-850 p-6 rounded-xl flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                      <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase">TODAY'S ACTIVE TRIAGE</span>
                      <span className="text-[9px] font-mono px-2 py-0.5 bg-zinc-950 border border-zinc-850 rounded text-zinc-400">
                        {pendingTasks.length} PENDING
                      </span>
                    </div>

                    {pendingTasks.length === 0 ? (
                      <div className="py-12 text-center text-xs text-zinc-500 font-light">
                        All clear! You have no pending tasks.
                      </div>
                    ) : (
                      <div className="space-y-3.5 max-h-55 overflow-y-auto pr-1">
                        {pendingTasks.slice(0, 3).map((task) => (
                          <div 
                            key={task.id} 
                            onClick={() => handleTabChange("tasks")}
                            className="bg-zinc-950 border border-zinc-900 hover:border-brand-yellow/20 p-3 rounded-lg flex items-center justify-between gap-3 cursor-pointer transition-colors"
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-white block truncate">{task.title}</span>
                              <span className="text-[9px] font-mono text-zinc-500">Estimated: {task.estimatedMinutes}m Sprint</span>
                            </div>
                            <span className={`text-[8px] font-mono font-extrabold px-1.5 py-0.5 rounded border shrink-0 ${
                              task.priority === "Critical" 
                                ? "bg-red-500/10 border-red-500/20 text-red-400" 
                                : "bg-zinc-900 border-zinc-850 text-zinc-400"
                            }`}>
                              {task.priority.toUpperCase()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {pendingTasks.length > 3 && (
                    <button
                      onClick={() => handleTabChange("tasks")}
                      className="w-full text-center py-2 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 text-zinc-400 text-xs font-mono font-bold tracking-wider rounded-lg transition-colors mt-4"
                    >
                      VIEW ALL {pendingTasks.length} TASKS
                    </button>
                  )}
                </div>

                {/* Upcoming close Deadlines (3 cols) */}
                <div className="md:col-span-3 bg-dark-card border border-zinc-850 p-6 rounded-xl flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                      <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase">CLOSE ALARMS</span>
                      <Clock size={14} className="text-red-500" />
                    </div>

                    {upcomingDeadlines.length === 0 ? (
                      <div className="py-12 text-center text-xs text-zinc-500 font-light">
                        No close alarms active.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {upcomingDeadlines.map((t) => {
                          const deadlineDate = new Date(t.deadline);
                          return (
                            <div key={t.id} className="space-y-1">
                              <span className="text-xs font-bold text-white block truncate">{t.title}</span>
                              <span className="text-[9px] font-mono text-red-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                Deadline: {deadlineDate.toLocaleDateString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {upcomingDeadlines.length > 0 && (
                    <button
                      onClick={() => handleTabChange("calendar")}
                      className="w-full text-center py-2 bg-zinc-950 border border-zinc-900 hover:border-zinc-850 text-zinc-400 text-xs font-mono font-bold tracking-wider rounded-lg transition-colors mt-4"
                    >
                      DASHBOARD CALENDAR
                    </button>
                  )}
                </div>
              </div>

              {/* Second row: Goal progress and Habit list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {/* Goal Progress lists */}
                <div className="bg-dark-card border border-zinc-850 p-6 rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase">MILESTONE TRACKS</span>
                    <Target size={14} className="text-zinc-400" />
                  </div>

                  {goals.length === 0 ? (
                    <div className="py-12 text-center text-xs text-zinc-500 font-light">
                      No active milestones.
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-55 overflow-y-auto pr-1">
                      {goals.slice(0, 3).map((goal) => (
                        <div key={goal.id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-zinc-200 truncate">{goal.title}</span>
                            <span className="font-mono text-brand-yellow font-bold">{goal.progress}%</span>
                          </div>
                          {/* Progress bar */}
                          <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-yellow rounded-full" style={{ width: `${goal.progress}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Habit Streaks widget */}
                <div className="bg-dark-card border border-zinc-850 p-6 rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase">ACTIVE HABIT STREAKS</span>
                    <Flame size={14} className="text-zinc-400" />
                  </div>

                  {habits.length === 0 ? (
                    <div className="py-12 text-center text-xs text-zinc-500 font-light">
                      No habit stacked active.
                    </div>
                  ) : (
                    <div className="space-y-3.5 max-h-55 overflow-y-auto pr-1">
                      {habits.slice(0, 3).map((habit) => (
                        <div key={habit.id} className="bg-zinc-950 border border-zinc-900 p-3 rounded-lg flex items-center justify-between">
                          <span className="text-xs font-bold text-zinc-200 truncate">{habit.title}</span>
                          <span className="font-mono text-xs font-bold text-brand-yellow flex items-center gap-0.5">
                            <Flame size={12} className="fill-brand-yellow text-brand-yellow animate-pulse" />
                            {habit.streak} DAYS
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. TASKS CENTER VIEW */}
          {activeTab === "tasks" && (
            <TasksView 
              tasks={tasks}
              onUpdateTasks={onUpdateTasks}
              onNavigateToAssistant={() => handleTabChange("assistant")}
              onSetGeneratedSchedule={onSetGeneratedSchedule}
              onNavigateToCalendar={() => handleTabChange("calendar")}
            />
          )}

          {/* 3. CALENDAR VIEW */}
          {activeTab === "calendar" && (
            <CalendarView 
              tasks={tasks}
              onUpdateTasks={onUpdateTasks}
              generatedSchedule={generatedSchedule}
              onSetGeneratedSchedule={onSetGeneratedSchedule}
            />
          )}

          {/* 4. MILESTONES GOALS VIEW */}
          {activeTab === "goals" && (
            <GoalsView 
              goals={goals}
              onUpdateGoals={onUpdateGoals}
            />
          )}

          {/* 5. HABIT STACKS VIEW */}
          {activeTab === "habits" && (
            <HabitsView 
              habits={habits}
              onUpdateHabits={onUpdateHabits}
            />
          )}

          {/* 6. AI ASSISTANT VIEW */}
          {activeTab === "assistant" && (
            <AiAssistantView 
              chatHistory={chatHistory}
              onUpdateChatHistory={onUpdateChatHistory}
            />
          )}

          {/* 7. SYSTEM CONFIG CONFIGURATION VIEW */}
          {activeTab === "settings" && (
            <div className="space-y-8" id="settings-tab-view">
              <div className="border-b border-zinc-900 pb-5">
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">System Configuration</h1>
                <p className="text-zinc-400 text-xs mt-1">Review active system bounds, container integration details, and demo resets.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Active Credentials profile info */}
                <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 space-y-4">
                  <h3 className="font-display font-semibold text-sm text-white border-b border-zinc-900 pb-2">
                    ACTIVE INGRESS PROFILE
                  </h3>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between border-b border-[#111] pb-2">
                      <span className="text-zinc-500">Identification:</span>
                      <span className="text-zinc-300 font-bold">{user.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#111] pb-2">
                      <span className="text-zinc-500">Credential Email:</span>
                      <span className="text-zinc-300">{user.email}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#111] pb-2">
                      <span className="text-zinc-500">Security Key:</span>
                      <span className="text-brand-yellow font-bold">LOCAL STATE ACTIVE</span>
                    </div>
                    <div className="flex justify-between border-b border-[#111] pb-2">
                      <span className="text-zinc-500">Port Allocation:</span>
                      <span className="text-emerald-400">0.0.0.0:3000 (INGRESS)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Gemini SDK version:</span>
                      <span className="text-zinc-400">@google/genai ^2.4.0</span>
                    </div>
                  </div>
                </div>

                {/* Configurations Toggles */}
                <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 space-y-4">
                  <h3 className="font-display font-semibold text-sm text-white border-b border-zinc-900 pb-2">
                    WORKSPACE PREFERENCES
                  </h3>

                  <div className="space-y-4 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="font-bold text-white block">Theme Mode</span>
                        <span className="text-zinc-500 text-[10px] font-light">Custom visual preset</span>
                      </div>
                      <span className="px-2.5 py-1 bg-zinc-950 border border-zinc-850 rounded text-brand-yellow font-mono text-[10px]">
                        {themeMode.toUpperCase()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="font-bold text-white block">Crunch Audio Alerts</span>
                        <span className="text-zinc-500 text-[10px] font-light">Tick-tock urgency sound on focus</span>
                      </div>
                      <button
                        onClick={() => setNotificationState(!notificationState)}
                        className={`px-3 py-1 font-mono text-[10px] font-bold rounded-lg border transition-all ${
                          notificationState
                            ? "bg-brand-yellow border-brand-yellow text-black"
                            : "bg-zinc-950 border-zinc-850 text-zinc-400"
                        }`}
                      >
                        {notificationState ? "ACTIVE" : "MUTED"}
                      </button>
                    </div>

                    {/* Reset button */}
                    <div className="pt-4 border-t border-zinc-900 flex justify-between gap-4">
                      <button
                        onClick={loadDemoData}
                        className="flex-1 py-2 bg-zinc-900 border border-zinc-800 hover:border-brand-yellow text-brand-yellow hover:text-white font-mono text-[10px] font-bold tracking-wider rounded-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw size={11} />
                        RE-SEED DEMO SPRINT
                      </button>
                      <button
                        onClick={() => {
                          onUpdateTasks([]);
                          onUpdateGoals([]);
                          onUpdateHabits([]);
                          onUpdateChatHistory([]);
                        }}
                        className="px-4 py-2 bg-zinc-950 border border-zinc-900 hover:border-red-500/20 text-zinc-500 hover:text-red-400 font-mono text-[10px] font-bold tracking-wider rounded-lg transition-all"
                      >
                        ERASE ALL
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
