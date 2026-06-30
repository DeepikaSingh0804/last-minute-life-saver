"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, Send, CheckCircle2, AlertTriangle, ShieldAlert } from "lucide-react";

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    urgency: "Normal",
    message: ""
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "We need to know who to address.";
    
    if (!formData.email.trim()) {
      tempErrors.email = "An email is required for responses.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please input a valid email address.";
    }
    
    if (!formData.message.trim()) {
      tempErrors.message = "Please write a brief transmission describing your situation.";
    } else if (formData.message.length < 10) {
      tempErrors.message = "Message is too short. Please provide at least 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API contact transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", urgency: "Normal", message: "" });
    }, 1200);
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" id="contact-section">
      <div className="text-center space-y-4 mb-12">
        <span className="font-mono text-xs text-brand-yellow tracking-widest uppercase">GET SECURE HELP</span>
        <h1 className="font-display font-bold text-4xl text-white tracking-tight">
          Establish <span className="text-brand-yellow">Emergency Contact</span>.
        </h1>
        <p className="text-zinc-400 text-sm max-w-xl mx-auto font-light">
          Are you facing an impossible product delivery, a server outage, or need immediate assistance scaling? Fire us a secure transmission.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Help indicators on the side */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 space-y-4">
            <h3 className="font-display font-bold text-sm text-white tracking-wide uppercase">
              TRANSMISSION CENTERS
            </h3>
            
            <div className="space-y-3 font-mono text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <Mail size={12} className="text-brand-yellow" />
                <span>support@lmlifesaver.ai</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare size={12} className="text-brand-yellow" />
                <span>Live Chat: Inside Dashboard</span>
              </div>
            </div>
          </div>

          <div className="bg-dark-card border border-zinc-850 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-brand-yellow">
              <ShieldAlert size={12} />
              <span>SLA GUARANTEE</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              Pro and Team subscribers receive priority responses within <b className="text-white">15 minutes</b> during peak crunch windows.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-8 bg-dark-card border border-[#222] rounded-xl p-6 sm:p-8 relative overflow-hidden">
          {isSuccess ? (
            <div className="text-center py-10 space-y-5 animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow rounded-full flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-2xl text-white">Transmission Successful</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto font-light leading-relaxed">
                  Your crisis message has been received by our Response Team. We are reviewing your priorities and will contact you shortly. Keep breathing!
                </p>
              </div>
              <button
                onClick={() => setIsSuccess(false)}
                className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 text-xs font-mono font-bold text-brand-yellow hover:text-white rounded-lg transition-colors"
              >
                SEND NEW TRANSMISSION
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="contact-name">
                  IDENTIFICATION / NAME
                </label>
                <input
                  type="text"
                  id="contact-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Commander Sarah"
                  className={`w-full bg-zinc-950 border rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-700 focus:outline-none transition-colors ${
                    errors.name ? "border-red-500/50" : "border-zinc-800 focus:border-brand-yellow"
                  }`}
                />
                {errors.name && (
                  <p className="text-[11px] text-red-500 font-mono mt-1 flex items-center gap-1">
                    <AlertTriangle size={10} /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="contact-email">
                  SECURE REPLY EMAIL
                </label>
                <input
                  type="text"
                  id="contact-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g., sarah@vessel.space"
                  className={`w-full bg-zinc-950 border rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-700 focus:outline-none transition-colors ${
                    errors.email ? "border-red-500/50" : "border-zinc-800 focus:border-brand-yellow"
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-red-500 font-mono mt-1 flex items-center gap-1">
                    <AlertTriangle size={10} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Urgency */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="contact-urgency">
                  CRISIS URGENCY LEVEL
                </label>
                <select
                  id="contact-urgency"
                  value={formData.urgency}
                  onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-yellow"
                >
                  <option value="Normal">Normal - Casual Question</option>
                  <option value="High">High - Impending Deadline Stressed</option>
                  <option value="Emergency">CRITICAL - Severe Crisis (Failure Imminent)</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="contact-message">
                  TRANSMISSION DETAIL
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline the critical blockages you are facing..."
                  className={`w-full bg-zinc-950 border rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-700 focus:outline-none transition-colors ${
                    errors.message ? "border-red-500/50" : "border-zinc-800 focus:border-brand-yellow"
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-red-500 font-mono mt-1 flex items-center gap-1">
                    <AlertTriangle size={10} /> {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="contact-submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-brand-yellow hover:bg-brand-yellow-hover text-black font-mono font-bold text-xs tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-2 glow-yellow disabled:opacity-55"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    TRANSMITTING BROADCAST...
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    LAUNCH SECURE TRANSMISSION
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
