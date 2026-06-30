"use client";

import React, { useState } from "react";
import { Zap, Clock } from "lucide-react";

export default function TriageSandbox() {
  const [demoInput, setDemoInput] = useState("");
  const [demoOutput, setDemoOutput] = useState<{
    urgency: number;
    priority: "CRITICAL" | "HIGH" | "MEDIUM";
    strategy: string;
    time: number;
  } | null>(null);
  const [isTriaging, setIsTriaging] = useState(false);

  const handleTriageDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoInput.trim()) return;
    setIsTriaging(true);
    setDemoOutput(null);
    
    // Quick smart simulation of Gemini triage
    setTimeout(() => {
      const task = demoInput.toLowerCase();
      let urgency = 65;
      let priority: "CRITICAL" | "HIGH" | "MEDIUM" = "HIGH";
      let strategy = "Break it into 3 bullet points, turn off notifications, and write for 25 mins without editing.";
      let time = 25;

      if (task.includes("now") || task.includes("exam") || task.includes("tomorrow") || task.includes("urgent")) {
        urgency = 95;
        priority = "CRITICAL";
        strategy = "EMERGENCY BLOCK: Do a 15-minute raw skeleton draft immediately. No polish, just structure.";
        time = 15;
      } else if (task.includes("read") || task.includes("learn") || task.includes("book")) {
        urgency = 45;
        priority = "MEDIUM";
        strategy = "Skim headings and summaries first. Set a tight 20-min timer to capture 5 core takeaways.";
        time = 20;
      } else if (task.includes("code") || task.includes("build") || task.includes("project") || task.includes("bug")) {
        urgency = 88;
        priority = "CRITICAL";
        strategy = "Write down the exact input/output format first. Write mock data, then implement core logic in a 50-min sprint.";
        time = 50;
      }

      setDemoOutput({ urgency, priority, strategy, time });
      setIsTriaging(false);
    }, 850);
  };

  return (
    <div className="bg-dark-card border border-[#222] rounded-xl p-6 glow-yellow relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow/5 rounded-full blur-xl pointer-events-none" />
      
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-5">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
          <span className="font-mono text-xs font-semibold tracking-widest text-zinc-400">
            EMERGENCY SANDBOX
          </span>
        </div>
        <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-brand-yellow">
          LIVE SIMULATION
        </span>
      </div>

      <h3 className="font-display font-bold text-lg text-white mb-2">
        Got an impending deadline?
      </h3>
      <p className="text-xs text-zinc-400 mb-4 font-light">
        Type what you are stressed about right now. Our AI will instantly analyze, triage, and draft a tactical execution plan.
      </p>

      <form onSubmit={handleTriageDemo} className="space-y-4">
        <div>
          <input
            type="text"
            id="hero-demo-input"
            value={demoInput}
            onChange={(e) => setDemoInput(e.target.value)}
            placeholder="e.g., Code a react dashboard by tomorrow morning..."
            className="w-full bg-zinc-950 border border-zinc-800 focus:border-brand-yellow rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-all duration-200"
          />
        </div>
        <button
          type="submit"
          id="hero-demo-btn"
          disabled={isTriaging || !demoInput.trim()}
          className="w-full py-2.5 bg-zinc-900 border border-zinc-800 hover:border-brand-yellow hover:text-brand-yellow text-zinc-300 font-mono text-xs font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isTriaging ? (
            <>
              <div className="w-4 h-4 border-2 border-brand-yellow border-t-transparent rounded-full animate-spin" />
              CALCULATING URGENCIES...
            </>
          ) : (
            <>
              <Zap size={12} className="text-brand-yellow" />
              INSTANT AI TRIAGE
            </>
          )}
        </button>
      </form>

      {/* Triage Output Area */}
      {demoOutput && (
        <div className="mt-5 bg-zinc-950 border border-[#222] rounded-lg p-4 animate-in fade-in duration-300 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-zinc-400">Calculated Urgency:</span>
            <span className={`font-mono font-bold ${
              demoOutput.priority === "CRITICAL" ? "text-red-500" : "text-brand-yellow"
            }`}>
              {demoOutput.urgency}% ({demoOutput.priority})
            </span>
          </div>

          <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                demoOutput.priority === "CRITICAL" ? "bg-red-500" : "bg-brand-yellow"
              }`}
              style={{ width: `${demoOutput.urgency}%` }}
            />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-500 block">TACTICAL CRUNCH STRATEGY:</span>
            <p className="text-xs text-zinc-300 italic font-light leading-relaxed">
              "{demoOutput.strategy}"
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-brand-yellow font-mono font-bold bg-brand-yellow/5 border border-brand-yellow/10 px-2 py-1.5 rounded">
            <Clock size={12} />
            <span>Recommended Block: {demoOutput.time}m Pomodoro Sprint</span>
          </div>
        </div>
      )}
    </div>
  );
}
