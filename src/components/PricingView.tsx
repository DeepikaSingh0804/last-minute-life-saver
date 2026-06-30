import React from "react";
import Link from "next/link";
import { Check, HelpCircle, Zap, ShieldAlert, Star } from "lucide-react";

interface PricingViewProps {
  billingPeriod?: "monthly" | "annually";
  isLoggedIn?: boolean;
  currentPlan?: string;
  onSelectPlan?: (plan: string) => void;
}

export default function PricingView({ billingPeriod = "monthly", isLoggedIn = false, currentPlan = "Free", onSelectPlan}: PricingViewProps) {
  const plans = [
    {
      name: "Free",
      priceMonthly: 0,
      priceAnnually: 0,
      desc: "For occasional procrastinators who need basic triage.",
      features: [
        "Up to 10 active tasks",
        "3 Goals & 3 Habits tracker",
        "Basic AI Triage (3 calls/day)",
        "Standard static Calendar",
        "Local browser persistence"
      ],
      cta: "Get Started Free",
      isPopular: false,
      glow: false
    },
    {
      name: "Pro",
      priceMonthly: 12,
      priceAnnually: 9,
      desc: "For students, creators & professionals surviving heavy crunch.",
      features: [
        "Unlimited tasks, goals & habits",
        "Unlimited AI Triage (Gemini-powered)",
        "Hour-by-hour dynamic schedule builder",
        "Interactive 24/7 AI productivity companion",
        "Advanced calendar deadline heatmaps",
        "Custom Pomodoro focused triggers"
      ],
      cta: "Survive Now",
      isPopular: true,
      glow: true
    },
    {
      name: "Team",
      priceMonthly: 39,
      priceAnnually: 29,
      desc: "For hackathon teams and startups crushing high-stakes milestones.",
      features: [
        "Everything in Pro plan",
        "Shared team dashboard workspaces",
        "Cross-team priority auto-balancing",
        "Automated deadline escalation alerts",
        "Dedicated team productivity reports",
        "Priority Gemini-3.5-pro processing speed"
      ],
      cta: "Deploy Team Rescue",
      isPopular: false,
      glow: false
    }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="pricing-section">
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
        <span className="font-mono text-xs text-brand-yellow tracking-widest uppercase">TRANSPARENT VALUE</span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight">
          Invest in Your <span className="text-brand-yellow">Sanity</span>.
        </h1>
        <p className="text-zinc-400 text-base font-light">
          No hidden locks. Choose the plan that matches your frequency of tight deadlines. Save 25% with annual billing.
        </p>

        {/* Billing Period Toggle using Link params (pure SSR approach!) */}
        <div className="flex items-center justify-center pt-6">
          <div className="bg-zinc-900 p-1 rounded-lg border border-zinc-800 flex items-center">
            <Link
              href={`/pricing?billing=monthly`}
              className={`px-4 py-1.5 rounded-md text-xs font-mono font-bold tracking-wide transition-all ${
                billingPeriod === "monthly"
                  ? "bg-brand-yellow text-black"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              MONTHLY
            </Link>
            <Link
              href={`/pricing?billing=annually`}
              className={`px-4 py-1.5 rounded-md text-xs font-mono font-bold tracking-wide transition-all ${
                billingPeriod === "annually"
                  ? "bg-brand-yellow text-black"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              ANNUALLY (-25%)
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
        {plans.map((plan) => {
          const price = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceAnnually;
          const isCurrent = currentPlan.toLowerCase() === plan.name.toLowerCase();
          const targetUrl = isLoggedIn ? "/dashboard" : "/signup";

          return (
            <div
              key={plan.name}
              id={`pricing-card-${plan.name.toLowerCase()}`}
              className={`bg-zinc-900/40 border rounded-xl p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                plan.glow ? "border-brand-yellow glow-yellow" : "border-zinc-850 hover:border-zinc-700"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 border-brand-yellow text-black text-[10px] font-mono font-bold px-3 py-1 rounded-bl-lg tracking-wider flex items-center gap-1">
                  <Star size={10} className="fill-black" /> POPULAR RESCUE
                </div>
              )}

              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2 flex items-center gap-2">
                  {plan.name}
                  {plan.glow && <Zap size={16} className="text-brand-yellow fill-brand-yellow" />}
                </h3>
                <p className="text-zinc-400 text-xs font-light min-h-9 mb-6">
                  {plan.desc}
                </p>

                {/* Price block */}
                <div className="mb-6 flex items-baseline">
                  <span className="font-display font-bold text-4xl text-white">${price}</span>
                  <span className="text-zinc-500 font-mono text-xs ml-1">
                    /{billingPeriod === "monthly" ? "mo" : "mo, billed annually"}
                  </span>
                </div>

                <div className="border-t border-[#1a1a1a] my-6" />

                {/* Features */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start text-xs text-zinc-300">
                      <span className="p-0.5 rounded bg-brand-yellow/10 text-brand-yellow mr-2.5 mt-0.5 shrink-0">
                        <Check size={10} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              {isCurrent ? (
                <button
                  className="w-full py-3 rounded-lg text-xs font-mono font-bold tracking-wider bg-zinc-800 text-zinc-400 cursor-not-allowed"
                  disabled
                >
                  ACTIVE PLAN
                </button>
              ) : (
                <Link
                  href={targetUrl}
                  className={`w-full py-3 rounded-lg text-xs font-mono font-bold tracking-wider text-center transition-all duration-300 ${
                    plan.glow
                      ? "bg-brand-yellow text-black hover:bg-brand-yellow-hover block [box-shadow:0_0_15px_rgba(250,204,21,0.15)]"
                      : "bg-zinc-950 text-white border border-zinc-800 hover:border-brand-yellow/30 block"
                  }`}
                >
                  {plan.cta.toUpperCase()}
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Emergency disclaimer banner */}
      <div className="mt-16 bg-dark-bg border border-[#222] rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-3 text-left">
          <div className="p-2 bg-red-500/10 text-red-500 rounded-md">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Need an Instant Custom Corporate Solution?</h4>
            <p className="text-xs text-zinc-400 font-light">Custom configurations for universities, teams under extreme agency deadlines, and enterprise sprints.</p>
          </div>
        </div>
        <Link
          href="/contact"
          className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-brand-yellow text-white hover:text-brand-yellow text-xs font-mono font-bold tracking-wider rounded-lg text-center transition-colors shrink-0"
        >
          CONTACT SALES
        </Link>
      </div>
    </div>
  );
}
