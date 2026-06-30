import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { 
  Sparkles, Send, RefreshCw, Terminal, ChevronRight, User, AlertCircle, Trash2 
} from "lucide-react";

interface AiAssistantViewProps {
  chatHistory: ChatMessage[];
  onUpdateChatHistory: (history: ChatMessage[]) => void;
}

export default function AiAssistantView({ chatHistory, onUpdateChatHistory }: AiAssistantViewProps) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isLoading]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    setErrorText("");
    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(2, 9),
      role: "user",
      content: messageText.trim(),
      timestamp: new Date().toISOString()
    };

    const nextHistory = [...chatHistory, userMsg];
    onUpdateChatHistory(nextHistory);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: nextHistory.map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) {
        throw new Error("Generative server returned an error. Ensure your Gemini API Key is configured in Settings > Secrets.");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(36).substring(2, 9),
        role: "assistant",
        content: data.text || "I was unable to formulate a strategy for this query.",
        timestamp: new Date().toISOString()
      };

      onUpdateChatHistory([...nextHistory, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Failed to communicate with the tactical AI node.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const handleClearChat = () => {
    onUpdateChatHistory([]);
  };

  // Preset quick instructions for immediate stress-relief!
  const presets = [
    {
      label: "Plan My Day",
      prompt: "Create an hourly study and work schedule for an intense day. Block out breaks."
    },
    {
      label: "Prioritize My Tasks",
      prompt: "I am overwhelmed. Guide me on how to triage my task backlog when everything feels urgent."
    },
    {
      label: "Study Schedule",
      prompt: "Design an emergency 4-hour high-impact cram schedule for an important technical exam tomorrow."
    },
    {
      label: "Interview Prep Plan",
      prompt: "Create a 60-minute quick-fire interview preparation routine for a frontend role."
    }
  ];

  return (
    <div className="space-y-8 h-[calc(100vh-12rem)] flex flex-col justify-between" id="ai-assistant-container">
      {/* Header and stats */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 shrink-0">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white flex items-center gap-2">
            <Terminal size={24} className="text-brand-yellow" />
            AI Productivity Companion
          </h1>
          <p className="text-zinc-400 text-xs mt-1">Chat securely with the Gemini model to organize schedules, unlock focus, or plan study blocks.</p>
        </div>

        {chatHistory.length > 0 && (
          <button
            onClick={handleClearChat}
            className="px-3 py-1.5 bg-zinc-950 border border-zinc-850 text-zinc-500 hover:text-red-400 font-mono text-[10px] rounded-lg transition-colors flex items-center gap-1.5"
            title="Clear Terminal history"
          >
            <Trash2 size={12} />
            CLEAR LOG
          </button>
        )}
      </div>

      {/* Errors */}
      {errorText && (
        <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-400 flex items-start gap-2.5 shrink-0">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <div>
            <span className="font-mono font-bold block mb-0.5">Terminal Error</span>
            <p className="font-light">{errorText}</p>
          </div>
        </div>
      )}

      {/* Chat Log Matrix */}
      <div className="flex-1 bg-zinc-950/40 border border-[#222] rounded-xl p-5 overflow-y-auto space-y-4 font-sans text-sm min-h-0 flex flex-col">
        {chatHistory.length === 0 ? (
          <div className="my-auto text-center space-y-5 py-6">
            <div className="w-12 h-12 bg-brand-yellow/10 border border-brand-yellow/35 text-brand-yellow rounded-xl flex items-center justify-center mx-auto animate-pulse">
              <Sparkles size={22} className="fill-brand-yellow" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-white">Security terminal is online</h4>
              <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto">
                Ask me to write study schedules, interview prep plans, or help prioritize your active tasks.
              </p>
            </div>

            {/* Presets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto pt-4 text-left">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(p.prompt)}
                  className="p-3 bg-zinc-900/40 border border-zinc-850 rounded-lg text-xs text-zinc-300 hover:border-brand-yellow/30 hover:bg-zinc-900 transition-all text-left flex items-start gap-2.5 group"
                >
                  <ChevronRight size={14} className="text-brand-yellow shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                  <div>
                    <span className="font-mono font-bold text-brand-yellow block mb-0.5 uppercase tracking-wide text-[10px]">
                      {p.label}
                    </span>
                    <span className="font-light text-zinc-400 group-hover:text-zinc-200 transition-colors">
                      "{p.prompt}"
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {chatHistory.map((msg) => {
              const isAssistant = msg.role === "assistant";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-3xl ${
                    isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border text-xs font-mono font-bold ${
                    isAssistant 
                      ? "bg-brand-yellow/10 border-brand-yellow/20 text-brand-yellow" 
                      : "bg-zinc-900 border-zinc-800 text-zinc-400"
                  }`}>
                    {isAssistant ? <Sparkles size={14} /> : <User size={14} />}
                  </div>

                  {/* Bubble */}
                  <div className={`p-4 rounded-xl border leading-relaxed ${
                    isAssistant
                      ? "bg-dark-card border-zinc-850 text-zinc-200"
                      : "bg-zinc-950 border-zinc-850 text-white font-medium"
                  }`}>
                    {/* Render newlines */}
                    <p className="whitespace-pre-wrap font-light text-xs sm:text-sm">
                      {msg.content}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-3 mr-auto max-w-3xl animate-pulse">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border bg-brand-yellow/10 border-brand-yellow/20 text-brand-yellow">
                  <RefreshCw size={14} className="animate-spin" />
                </div>
                <div className="p-4 rounded-xl border bg-dark-card border-zinc-850 text-zinc-400 text-xs font-mono">
                  LAUNCHING ANALYSIS SCHEME...
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Input controls */}
      <form onSubmit={handleSubmit} className="flex gap-2.5 shrink-0 pt-4 border-t border-[#111]">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask AI to formulate cramps, study models, or review tasks..."
          className="flex-1 bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-xl px-4 py-3.5 text-xs sm:text-sm text-white focus:outline-none placeholder-zinc-700"
          disabled={isLoading}
          required
        />
        <button
          type="submit"
          id="chat-send-btn"
          disabled={isLoading || !inputText.trim()}
          className="px-5 bg-brand-yellow text-black font-mono font-bold text-xs tracking-wider rounded-xl hover:bg-brand-yellow-hover flex items-center gap-1.5 transition-colors disabled:opacity-50"
        >
          <Send size={14} />
          <span>SEND</span>
        </button>
      </form>
    </div>
  );
}
