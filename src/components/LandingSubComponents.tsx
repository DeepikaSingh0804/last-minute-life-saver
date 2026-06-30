import React from "react";
import Link from "next/link";
import { 
  Zap, ArrowRight, ShieldAlert, Sparkles, CheckCircle, 
  Clock, Target, Compass, BookOpen, AlertTriangle 
} from "lucide-react";
import TriageSandbox from "./TriageSandbox";

interface HeroProps {
 startUrl: string;
 onStart: () => void;
}
// startUrl
export function Hero({ startUrl, onStart }: HeroProps) {
  return (
    <div className="relative overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32" id="hero-section">
      {/* Absolute ambient lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-brand-yellow/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-50 h-50 bg-yellow-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono tracking-wider text-brand-yellow">
              <Zap size={12} className="animate-pulse" />
              <span>THE ULTIMATE CRUNCH-TIME SYSTEM</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] text-glow">
              Never Miss Another <br />
              <span className="text-brand-yellow underline decoration-brand-yellow/30 decoration-wavy">Deadline</span> Again.
            </h1>

            <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Last-Minute Life Saver is the ultra-tactical AI assistant that takes your chaotic pile of tasks, applies emergency triaging, and builds an hour-by-hour action routine to rescue your deliverables.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                id="hero-cta-primary"
                href={startUrl}
                className="px-8 py-4 bg-brand-yellow hover:bg-brand-yellow-hover text-black font-bold font-display rounded-lg flex items-center justify-center gap-2 transition-all duration-300 glow-yellow transform hover:-translate-y-1"
              >
                Start Rescuing Tasks
                <ArrowRight size={18} />
              </Link>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-zinc-900 text-white font-medium hover:bg-zinc-850 rounded-lg border border-zinc-800 flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-1"
              >
                Watch How It Works
              </a>
            </div>

            {/* Micro proof badges */}
            <div className="pt-4 border-t border-[#1a1a1a] flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 font-mono text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-brand-yellow" /> Powered by Gemini 3.5 Flash
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={12} className="text-brand-yellow" /> Zero-friction Schedule Blocking
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle size={12} className="text-brand-yellow" /> Local Persistence Built-in
              </span>
            </div>
          </div>

          {/* Interactive Demo Triage Sandbox */}
          <div className="lg:col-span-5">
            <TriageSandbox />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const features = [
    {
      icon: <Zap className="text-brand-yellow" size={24} />,
      title: "AI Task Prioritization",
      desc: "Our Gemini model evaluates deadline proximity, cognitive effort, and real impact to dynamically reorganize your task stack. No guesswork."
    },
    {
      icon: <Clock className="text-brand-yellow" size={24} />,
      title: "Smart Scheduling",
      desc: "Instantly draft hour-by-hour schedules customized to your crunch period. Blocks focus on high-impact tasks while scheduling micro-recharges."
    },
    {
      icon: <Target className="text-brand-yellow" size={24} />,
      title: "Goal Tracking",
      desc: "Set mid-term targets, track your live progress bars, and analyze critical statistics. Know exactly where your energy is moving."
    },
    {
      icon: <Compass className="text-brand-yellow" size={24} />,
      title: "Habit Stacking",
      desc: "Establish core daily and weekly disciplines. Track live streaks and success percentages to build unbreakable momentum under fire."
    },
    {
      icon: <BookOpen className="text-brand-yellow" size={24} />,
      title: "Urgency Indicators",
      desc: "Immediate visualization of imminent deadline failure. Colored alarms and dynamic urgency metrics prevent tasks from slipping."
    },
    {
      icon: <AlertTriangle className="text-brand-yellow" size={24} />,
      title: "AI Productivity Insights",
      desc: "Receive customized, context-aware breakdowns and motivational tactical pep-talks directly from our Gemini integration."
    }
  ];

  return (
    <div className="py-24 bg-zinc-950 border-t border-[#111]" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Designed for the <span className="text-brand-yellow">Crunch Hour</span>.
          </h2>
          <p className="text-zinc-400 text-base font-light">
            Generic project managers make you organize; we make you execute. Every tool is optimized to reduce friction, isolate distraction, and deliver on time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div 
              key={idx}
              id={`feature-card-${idx}`}
              className="bg-zinc-900/50 border border-zinc-850 p-6 rounded-xl hover:border-brand-yellow/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center mb-5 group-hover:bg-brand-yellow/5 group-hover:border-brand-yellow/20 transition-all duration-300">
                {feat.icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-brand-yellow transition-colors">
                {feat.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Dump the Chaos",
      desc: "Dump your tasks, exams, mockups, or study materials into our fast input. Don't worry about formatting, ordering, or timelines."
    },
    {
      num: "02",
      title: "AI Triaging & Scheduling",
      desc: "Click 'Triage'. Our custom Gemini server instantly scores task urgency, suggests block-execution times, and constructs a flawless daily timeline."
    },
    {
      num: "03",
      title: "Execute under Fire",
      desc: "Open your custom dashboard, toggle task timers, complete your daily habits, and watch your deadline anxieties vanish."
    }
  ];

  return (
    <div className="py-24 bg-black" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs text-brand-yellow tracking-widest uppercase">THE SURVIVAL WORKFLOW</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            How You Defeat <span className="text-brand-yellow">Deadlines</span>.
          </h2>
          <p className="text-zinc-400 text-base font-light">
            Three simple phases to transition from sheer deadline paralysis to highly optimized flow states.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Connector line for large screens */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-zinc-900 -translate-y-12 z-0" />

          {steps.map((step, idx) => (
            <div 
              key={idx}
              id={`step-card-${idx}`}
              className="bg-[#0c0c0c] border border-zinc-850 rounded-xl p-8 relative z-10 hover:border-brand-yellow/20 transition-all duration-300 flex flex-col items-start"
            >
              <div className="font-mono font-extrabold text-4xl sm:text-5xl text-zinc-800 hover:text-brand-yellow/30 transition-colors mb-6">
                {step.num}
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
