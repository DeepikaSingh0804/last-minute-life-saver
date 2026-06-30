import React from "react";
import { Compass, ShieldAlert, Award, Clock, Lightbulb, Users, Terminal } from "lucide-react";

export default function AboutView() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-16" id="about-section">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="font-mono text-xs text-brand-yellow tracking-widest uppercase">THE CRISIS MANIFESTO</span>
        <h1 className="font-display font-bold text-4xl text-white tracking-tight">
          Born out of <span className="text-brand-yellow">Procrastination</span>.
        </h1>
        <p className="text-zinc-400 text-sm font-light leading-relaxed">
          Traditional productivity tools ask you to map out your life over quarters. They assume you have perfect control, zero anxiety, and unlimited mental runway. But real productivity happens under fire.
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div className="bg-dark-card border border-zinc-850 p-6 rounded-xl space-y-3 hover:border-zinc-700 transition-colors">
          <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow w-fit rounded-lg">
            <Compass size={20} />
          </div>
          <h3 className="font-display font-semibold text-lg text-white">Our Mission</h3>
          <p className="text-xs text-zinc-400 font-light leading-relaxed">
            We are dedicated to removing the cognitive friction of organization. When you're stressed, you shouldn't have to plan. Our system uses advanced generative AI to do the thinking so you can do the executing.
          </p>
        </div>

        <div className="bg-dark-card border border-zinc-850 p-6 rounded-xl space-y-3 hover:border-zinc-700 transition-colors">
          <div className="p-2.5 bg-brand-yellow/10 text-brand-yellow w-fit rounded-lg">
            <Clock size={20} />
          </div>
          <h3 className="font-display font-semibold text-lg text-white">Tactical Focus Blocking</h3>
          <p className="text-xs text-zinc-400 font-light leading-relaxed">
            Planning is simple, but execution is difficult. We integrate custom Pomodoro parameters, visual heatmaps, and habit timers directly inside the application workspace to lock in flow states.
          </p>
        </div>
      </div>

      {/* Team section */}
      <div className="border-t border-[#1a1a1a] pt-12">
        <div className="text-center space-y-2 mb-10">
          <h2 className="font-display font-bold text-2xl text-white">The Core Philosophy</h2>
          <p className="text-xs text-zinc-400 font-light">
            Built by engineers who understand what it means to write code at 3:00 AM before a deadline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900/40 border border-zinc-850 rounded-xl p-5 text-center space-y-3">
            <div className="w-12 h-12 bg-zinc-950 border border-zinc-850 rounded-full flex items-center justify-center mx-auto text-brand-yellow text-sm font-mono font-bold">
              AI
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Triage Engine</h4>
              <p className="text-[11px] text-brand-yellow font-mono mt-0.5">GEMINI-3.5-FLASH</p>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              Dynamically evaluates tasks against close timers and effort constraints, outputting precise prioritization lists in milliseconds.
            </p>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-850 rounded-xl p-5 text-center space-y-3">
            <div className="w-12 h-12 bg-zinc-950 border border-zinc-850 rounded-full flex items-center justify-center mx-auto text-brand-yellow text-sm font-mono font-bold">
              SLA
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Schedules Generator</h4>
              <p className="text-[11px] text-brand-yellow font-mono mt-0.5">STRICT CALENDAR BLOCKS</p>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              Applies a high-intensity interval structure to your agenda. Balances urgent deliverables with strategic, short recharge intervals.
            </p>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-850 rounded-xl p-5 text-center space-y-3">
            <div className="w-12 h-12 bg-zinc-950 border border-zinc-850 rounded-full flex items-center justify-center mx-auto text-brand-yellow text-sm font-mono font-bold">
              SYS
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Anti-Anxiety Loop</h4>
              <p className="text-[11px] text-brand-yellow font-mono mt-0.5">LOCAL PERSISTENCE</p>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              Stores all your active milestones inside secure browser state. Zero remote data leaks, zero delays. Work instantly from anywhere.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
