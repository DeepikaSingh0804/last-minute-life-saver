"use client";

import React, { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import DashboardView from "../../components/DashboardView";
import { Task, Goal, Habit, ChatMessage } from "../../types";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // State managers
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [generatedSchedule, setGeneratedSchedule] = useState<any>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Load local storage states on client load
    if (typeof window !== "undefined") {
      try {
        const storedTasks = localStorage.getItem("lmls_tasks");
        if (storedTasks) setTasks(JSON.parse(storedTasks));

        const storedGoals = localStorage.getItem("lmls_goals");
        if (storedGoals) setGoals(JSON.parse(storedGoals));

        const storedHabits = localStorage.getItem("lmls_habits");
        if (storedHabits) setHabits(JSON.parse(storedHabits));

        const storedChat = localStorage.getItem("lmls_chat");
        if (storedChat) setChatHistory(JSON.parse(storedChat));

        const storedSchedule = localStorage.getItem("lmls_schedule");
        if (storedSchedule) setGeneratedSchedule(JSON.parse(storedSchedule));
      } catch (e) {
        console.error("Failed to parse localStorage states:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signup");
    }
  }, [status, router]);

  if (!isMounted || status === "loading") {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-zinc-500 uppercase tracking-widest animate-pulse">Establishing Secure Workspace Connection...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated" || !session?.user) {
    return null;
  }

  // Adapter functions that update state & sync with localStorage
  const handleUpdateTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem("lmls_tasks", JSON.stringify(updatedTasks));
  };

  const handleUpdateGoals = (updatedGoals: Goal[]) => {
    setGoals(updatedGoals);
    localStorage.setItem("lmls_goals", JSON.stringify(updatedGoals));
  };

  const handleUpdateHabits = (updatedHabits: Habit[]) => {
    setHabits(updatedHabits);
    localStorage.setItem("lmls_habits", JSON.stringify(updatedHabits));
  };

  const handleUpdateChatHistory = (updatedChat: ChatMessage[]) => {
    setChatHistory(updatedChat);
    localStorage.setItem("lmls_chat", JSON.stringify(updatedChat));
  };

  const handleSetGeneratedSchedule = (schedule: any) => {
    setGeneratedSchedule(schedule);
    localStorage.setItem("lmls_schedule", JSON.stringify(schedule));
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const handleNavigate = (view: string) => {
    if (view === "home") router.push("/");
    else if (view === "features") router.push("/features");
    else if (view === "pricing") router.push("/pricing");
    else if (view === "about") router.push("/about");
    else if (view === "contact") router.push("/contact");
    else router.push(`/dashboard?tab=${view}`);
  };

  // Prepare custom user object required by DashboardView
  const dashboardUser = {
    email: session.user.email || "user@lmlifesaver.ai",
    name: session.user.name || session.user.email?.split("@")[0] || "Pilot"
  };

  return (
    <div className="animate-in fade-in duration-500">
      <DashboardView 
        user={dashboardUser}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        tasks={tasks}
        onUpdateTasks={handleUpdateTasks}
        goals={goals}
        onUpdateGoals={handleUpdateGoals}
        habits={habits}
        onUpdateHabits={handleUpdateHabits}
        chatHistory={chatHistory}
        onUpdateChatHistory={handleUpdateChatHistory}
        generatedSchedule={generatedSchedule}
        onSetGeneratedSchedule={handleSetGeneratedSchedule}
      />
    </div>
  );
}
