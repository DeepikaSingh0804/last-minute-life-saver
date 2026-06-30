import React, { useState, useEffect } from "react";
import { Task, Goal, Habit, ChatMessage } from "./types";

// Dynamic Views
import Navbar from "./components/Navbar";
import { Hero, FeaturesSection, HowItWorksSection } from "./components/LandingSubComponents";
import PricingView from "./components/PricingView";
import ContactView from "./components/ContactView";
import AboutView from "./components/AboutView";
import AuthView from "./components/AuthView";
import DashboardView from "./components/DashboardView";

export default function App() {
  // Navigation Routing State
  // 'home' | 'features' | 'pricing' | 'about' | 'contact' | 'login' | 'signup' | 'forgot' | 'dashboard'
  const [currentView, setCurrentView] = useState<string>("home");

  // User State
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);

  // Core Data States
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [generatedSchedule, setGeneratedSchedule] = useState<any>(null);

  // Initialize data states from local storage for durable client persistence!
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("lmls_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setCurrentView("dashboard"); // auto-redirect logged in users to dashboard
      }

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
      console.error("Local storage initialization failed:", e);
    }
  }, []);

  // 1. Dynamic Next.js-Style SEO Optimizations in Client Mode
  useEffect(() => {
    let title = "Last-Minute Life Saver | AI-Powered Task Prioritization & Crunch-Time Scheduler";
    let desc = "Beat impending deadlines with Last-Minute Life Saver. Our advanced Gemini AI triages your tasks, builds tactical hour-by-hour emergency schedules, and safeguards your deliverables.";
    
    switch (currentView) {
      case "home":
        title = "Last-Minute Life Saver | AI-Powered Task Prioritization & Crunch-Time Scheduler";
        desc = "Beat impending deadlines with Last-Minute Life Saver. Our advanced Gemini AI triages your tasks, builds tactical hour-by-hour emergency schedules, and safeguards your deliverables.";
        break;
      case "features":
        title = "Advanced Features | AI Task Triaging & Scheduling - Last-Minute Life Saver";
        desc = "Explore our core features: AI-driven urgency scores, automated hourly emergency schedules, habit stacking, goal tracking, and live crunch-time pep-talks.";
        break;
      case "pricing":
        title = "Pricing Plans | Affordable Deadline Protection - Last-Minute Life Saver";
        desc = "Choose the perfect plan to safeguard your high-stakes deliverables. From a completely free trial to premium unlimited AI-powered workflow optimization.";
        break;
      case "about":
        title = "About Our Manifesto | The Crunch-Time Philosophy - Last-Minute Life Saver";
        desc = "Discover our tactical productivity manifesto designed specifically for high-pressure delivery, time boxing, and flow-state acceleration.";
        break;
      case "contact":
        title = "Secure Contact & Support | Reach the Team - Last-Minute Life Saver";
        desc = "Contact our emergency support team or read our FAQ to find instant answers for managing your intense study and work crunches.";
        break;
      case "login":
        title = "Secure Workspace Login | Last-Minute Life Saver";
        desc = "Log in to your secure, offline-first dashboard workspace to start prioritization and emergency scheduling.";
        break;
      case "signup":
        title = "Create a Secure Account | Last-Minute Life Saver";
        desc = "Register your account to access custom AI triage assistants, goal setting, and habit engines.";
        break;
      case "dashboard":
        title = "My Command Center Dashboard | Last-Minute Life Saver";
        desc = "Manage active workloads, check urgent AI priority scores, launch Pomodoro timers, and build emergency hour schedules.";
        break;
      default:
        break;
    }

    // Dynamic document metadata application
    document.title = title;
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", desc);
    } else {
      const newMeta = document.createElement("meta");
      newMeta.name = "description";
      newMeta.content = desc;
      document.head.appendChild(newMeta);
    }

    const metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (metaOgTitle) metaOgTitle.setAttribute("content", title);
    
    const metaOgDesc = document.querySelector('meta[property="og:description"]');
    if (metaOgDesc) metaOgDesc.setAttribute("content", desc);

    const linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) {
      linkCanonical.setAttribute("href", `https://last-minute-life-saver-697119576339.asia-southeast1.run.app/${currentView === "home" ? "" : currentView}`);
    }
  }, [currentView]);

  // 2. Hash Routing and Scroll Navigation support for `#how-it-works` & `#features`
  useEffect(() => {
    const handleHashAndScroll = () => {
      const hash = window.location.hash;
      if (hash === "#how-it-works") {
        setCurrentView("home");
        setTimeout(() => {
          const element = document.getElementById("how-it-works");
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 150);
      } else if (hash === "#features") {
        setCurrentView("home");
        setTimeout(() => {
          const element = document.getElementById("features");
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 150);
      }
    };

    // Run once on load
    handleHashAndScroll();

    // Listen to hash changes in browser
    window.addEventListener("hashchange", handleHashAndScroll);
    return () => {
      window.removeEventListener("hashchange", handleHashAndScroll);
    };
  }, []);

  // Update helper handlers which also sync with localStorage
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

  const handleLoginSuccess = (authorizedUser: { email: string; name: string }) => {
    setUser(authorizedUser);
    localStorage.setItem("lmls_user", JSON.stringify(authorizedUser));
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("lmls_user");
    setCurrentView("home");
  };

  const handleNavigate = (view: string) => {
    // If navigating to signup or forgot, redirect AuthView accordingly
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-between selection:bg-brand-yellow selection:text-black">
      {/* 
        Conditionally render public elements (Navbar, Footer) 
        and exclude them entirely when inside the specialized Dashboard Workspace
      */}
      {currentView !== "dashboard" && (
        <Navbar 
          currentView={currentView}
          onNavigate={handleNavigate}
          user={user}
          onLogout={handleLogout}
        />
      )}

      {/* Main Page Layout Switcher */}
      <div className="flex-1">
        {currentView === "home" && (
          <div className="animate-in fade-in duration-500">
            <Hero 
            startUrl={user ? "/dashboard" : "/signup"} 
            onStart={() => handleNavigate(user ? "dashboard" : "signup")} />
            <FeaturesSection />
            <HowItWorksSection />
          </div>
        )}

        {currentView === "features" && (
          <div className="animate-in fade-in duration-400">
            <FeaturesSection />
          </div>
        )}

        {currentView === "pricing" && (
          <div className="animate-in fade-in duration-400">
            <PricingView 
              currentPlan="Free"
              onSelectPlan={(plan) => {
                if (!user) {
                  handleNavigate("signup");
                } else {
                  handleNavigate("dashboard");
                }
              }}
            />
          </div>
        )}

        {currentView === "about" && (
          <div className="animate-in fade-in duration-400">
            <AboutView />
          </div>
        )}

        {currentView === "contact" && (
          <div className="animate-in fade-in duration-400">
            <ContactView />
          </div>
        )}

        {currentView === "login" && (
          <div className="animate-in fade-in duration-400">
            <AuthView 
              initialState="login" 
              onLoginSuccess={handleLoginSuccess} 
            />
          </div>
        )}

        {currentView === "signup" && (
          <div className="animate-in fade-in duration-400">
            <AuthView 
              initialState="signup" 
              onLoginSuccess={handleLoginSuccess} 
            />
          </div>
        )}

        {currentView === "forgot" && (
          <div className="animate-in fade-in duration-400">
            <AuthView 
              initialState="forgot" 
              onLoginSuccess={handleLoginSuccess} 
            />
          </div>
        )}

        {currentView === "dashboard" && user && (
          <div className="animate-in fade-in duration-500">
            <DashboardView 
              user={user}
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
        )}
      </div>

      {/* Public Footer */}
      {currentView !== "dashboard" && (
        <footer className="border-t border-[#111] bg-black py-12" id="footer-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <span className="font-display font-extrabold text-sm tracking-wider text-white">
                LAST-MINUTE <span className="text-brand-yellow">LIFE SAVER</span>
              </span>
              <p className="text-xs text-zinc-500 font-light leading-relaxed">
                Empowering individuals and teams to rescue high-stakes deliverables under severe time crunch. Zero excuses, 100% execution.
              </p>
            </div>

            <div className="space-y-3.5">
              <h4 className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest">Workspace</h4>
              <ul className="space-y-2 text-xs text-zinc-500">
                <li><button onClick={() => handleNavigate("home")} className="hover:text-brand-yellow">Home</button></li>
                <li><button onClick={() => handleNavigate("features")} className="hover:text-brand-yellow">Features</button></li>
                <li><button onClick={() => handleNavigate("pricing")} className="hover:text-brand-yellow">Pricing Plans</button></li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest">Vessel</h4>
              <ul className="space-y-2 text-xs text-zinc-500">
                <li><button onClick={() => handleNavigate("about")} className="hover:text-brand-yellow">About Manifesto</button></li>
                <li><button onClick={() => handleNavigate("contact")} className="hover:text-brand-yellow">Secure Contact</button></li>
                <li><a href="#how-it-works" className="hover:text-brand-yellow">Workflow</a></li>
              </ul>
            </div>

            <div className="space-y-3.5 font-mono text-xs text-zinc-500">
              <h4 className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest">Active Status</h4>
              <div className="space-y-1">
                <p>Status: <span className="text-emerald-500 font-bold">LIVE ONLINE</span></p>
                <p>Port Allocation: <span className="text-white font-bold">3000</span></p>
                <p className="text-[10px] mt-2 text-zinc-600">© 2026 LAST-MINUTE LIFE SAVER. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
