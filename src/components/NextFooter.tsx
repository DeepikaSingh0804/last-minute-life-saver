import React from "react";
import Link from "next/link";

export default function NextFooter() {
  return (
    <footer className="border-t border-[#111] bg-black py-12 mt-auto" id="footer-section">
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
            <li><Link href="/" className="hover:text-[#facc15]">Home</Link></li>
            <li><Link href="/features" className="hover:text-brand-yellow">Features</Link></li>
            <li><Link href="/pricing" className="hover:text-brand-yellow">Pricing Plans</Link></li>
          </ul>
        </div>

        <div className="space-y-3.5">
          <h4 className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest">Vessel</h4>
          <ul className="space-y-2 text-xs text-zinc-500">
            <li><Link href="/about" className="hover:text-brand-yellow">About Manifesto</Link></li>
            <li><Link href="/contact" className="hover:text-brand-yellow">Secure Contact</Link></li>
            <li><Link href="/#how-it-works" className="hover:text-brand-yellow">Workflow</Link></li>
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
  );
}
