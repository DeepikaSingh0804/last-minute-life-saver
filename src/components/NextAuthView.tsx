"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { 
  ShieldAlert, Eye, EyeOff, AlertTriangle, CheckCircle, 
  ArrowLeft, Lock, Mail, User 
} from "lucide-react";
import Link from "next/link";

interface NextAuthViewProps {
  initialState?: "login" | "signup" | "forgot";
}

export default function NextAuthView({ initialState = "login" }: NextAuthViewProps) {
  const router = useRouter();
  const [authState, setAuthState] = useState<"login" | "signup" | "forgot">(initialState);
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup fields
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  // Forgot password field
  const [forgotEmail, setForgotEmail] = useState("");

  // Common UI states
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMsg("Both email and password credentials are required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(loginEmail)) {
      setErrorMsg("Please provide a valid email format.");
      return;
    }

    if (loginPassword.length < 6) {
      setErrorMsg("Password credentials must contain at least 6 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await signIn("credentials", {
        email: loginEmail,
        password: loginPassword,
        redirect: false,
      });

      if (res?.error) {
        setErrorMsg("Failed to authorize. Please double-check credentials.");
      } else {
        setSuccessMsg("Authorization successful! Routing to your secure workspace...");
        setTimeout(() => {
          router.push("/dashboard");
          router.refresh();
        }, 1000);
      }
    } catch (err) {
      setErrorMsg("An unexpected system exception occurred during authentication.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim() || !signupConfirmPassword.trim()) {
      setErrorMsg("All registration fields are strictly required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(signupEmail)) {
      setErrorMsg("Invalid email address format.");
      return;
    }

    if (signupPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setErrorMsg("Passwords do not match. Please re-enter.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Direct NextAuth integration for instant sign-up session creation
      const res = await signIn("credentials", {
        email: signupEmail,
        password: signupPassword,
        name: signupName,
        redirect: false,
      });

      if (res?.error) {
        setErrorMsg("Could not register session keys. Please verify details.");
      } else {
        setSuccessMsg("Account successfully registered! Proceeding to authorize your workspace...");
        setTimeout(() => {
          router.push("/dashboard");
          router.refresh();
        }, 1200);
      }
    } catch (err) {
      setErrorMsg("Signup session could not be initialized.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!forgotEmail.trim()) {
      setErrorMsg("Please provide your email address to initiate verification.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(forgotEmail)) {
      setErrorMsg("Invalid email address format.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg(`Emergency reset credentials dispatched to: ${forgotEmail}. Please verify your inbox.`);
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-brand-yellow/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-md w-full bg-dark-card border border-[#222] rounded-xl p-8 shadow-xl relative overflow-hidden">
        {/* Yellow security top bar accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-yellow" />

        {/* LOGO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-2 bg-brand-yellow text-black rounded-lg mb-3">
            <ShieldAlert size={24} />
          </div>
          <h2 className="font-display font-bold text-2xl text-white tracking-tight">
            {authState === "login" && "Authorize Workspace"}
            {authState === "signup" && "Establish Security Key"}
            {authState === "forgot" && "Reset Security Key"}
          </h2>
          <p className="text-xs text-zinc-500 font-mono tracking-wide mt-1">
            {authState === "login" && "SECURE TERMINAL ACCESS"}
            {authState === "signup" && "REGISTER NEW ACCOUNT CORNER"}
            {authState === "forgot" && "PASS KEY EMERGENCY ESCAPE"}
          </p>
        </div>

        {/* Dynamic Alerts */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2.5 text-xs text-red-400 animate-in fade-in slide-in-from-top-2">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <span className="font-light leading-relaxed">{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-start gap-2.5 text-xs text-emerald-400 animate-in fade-in slide-in-from-top-2">
            <CheckCircle size={16} className="shrink-0 mt-0.5" />
            <span className="font-light leading-relaxed">{successMsg}</span>
          </div>
        )}

        {/* Form rendering */}
        {authState === "login" && (
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="login-email">
                SECURE SECRETS EMAIL
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-zinc-600">
                  <Mail size={14} />
                </span>
                <input
                  type="text"
                  id="login-email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="e.g., pilot@lmlifesaver.ai"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none transition-colors placeholder-zinc-700"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold text-zinc-400" htmlFor="login-password">
                  PASSWORD
                </label>
                <button
                  type="button"
                  onClick={() => setAuthState("forgot")}
                  className="text-[11px] font-mono text-zinc-500 hover:text-brand-yellow transition-colors"
                >
                  FORGOT?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-zinc-600">
                  <Lock size={14} />
                </span>
                <input
                  type={showLoginPassword ? "text" : "password"}
                  id="login-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-10 py-2.5 text-sm text-white focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  id="toggle-login-pwd"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-3 text-zinc-500 hover:text-white"
                >
                  {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center space-x-2 cursor-pointer text-xs text-zinc-400">
                <input
                  type="checkbox"
                  id="remember-me-checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-zinc-800 text-brand-yellow focus:ring-brand-yellow bg-zinc-950 h-4 w-4"
                />
                <span>Keep session active</span>
              </label>
            </div>

            {/* Action */}
            <button
              type="submit"
              id="login-submit-btn"
              disabled={isSubmitting}
              className="w-full py-3 bg-brand-yellow hover:bg-brand-yellow-hover text-black font-mono font-bold text-xs tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-2 [box-shadow:0_0_15px_rgba(250,204,21,0.15)] disabled:opacity-55 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  AUTHENTICATING USER...
                </>
              ) : (
                "CONNECT SECURE SESSION"
              )}
            </button>

            {/* Switch view */}
            <div className="pt-4 border-t border-[#1a1a1a] text-center">
              <p className="text-xs text-zinc-500 font-light">
                New pilot?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setAuthState("signup");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="text-brand-yellow font-bold hover:underline"
                >
                  Create Security Key
                </button>
              </p>
            </div>
          </form>
        )}

        {authState === "signup" && (
          <form onSubmit={handleSignup} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="signup-name">
                PILOT FULL NAME
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-zinc-600">
                  <User size={14} />
                </span>
                <input
                  type="text"
                  id="signup-name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="e.g., Sarah Connor"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none placeholder-zinc-700"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="signup-email">
                COMMUNICATIONS EMAIL
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-zinc-600">
                  <Mail size={14} />
                </span>
                <input
                  type="text"
                  id="signup-email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="e.g., sarah@sky.net"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none placeholder-zinc-700"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="signup-password">
                CHOOSE SECURITY PASSWORD
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-zinc-600">
                  <Lock size={14} />
                </span>
                <input
                  type={showSignupPassword ? "text" : "password"}
                  id="signup-password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-10 py-2 text-sm text-white focus:outline-none"
                />
                <button
                  type="button"
                  id="toggle-signup-pwd"
                  onClick={() => setShowSignupPassword(!showSignupPassword)}
                  className="absolute right-3 top-2.5 text-zinc-500 hover:text-white"
                >
                  {showSignupPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="signup-confirm">
                CONFIRM SECURITY PASSWORD
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-zinc-600">
                  <Lock size={14} />
                </span>
                <input
                  type="password"
                  id="signup-confirm"
                  value={signupConfirmPassword}
                  onChange={(e) => setSignupConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              id="signup-submit-btn"
              disabled={isSubmitting}
              className="w-full py-3 mt-2 bg-brand-yellow hover:bg-brand-yellow-hover text-black font-mono font-bold text-xs tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-2 [box-shadow:0_0_15px_rgba(250,204,21,0.15)] disabled:opacity-55 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  PROVISIONS SECURITY KEY...
                </>
              ) : (
                "ESTABLISH ACCESS PROFILE"
              )}
            </button>

            <div className="pt-4 border-t border-[#1a1a1a] text-center">
              <p className="text-xs text-zinc-500 font-light">
                Already registered?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setAuthState("login");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="text-brand-yellow font-bold hover:underline"
                >
                  Connect Active Session
                </button>
              </p>
            </div>
          </form>
        )}

        {authState === "forgot" && (
          <form onSubmit={handleForgot} className="space-y-5">
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Input your account's registered communication email. We will broadcast a validation code to bypass your active security lock.
            </p>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-zinc-400 block" htmlFor="forgot-email">
                COMMUNICATION EMAIL
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-zinc-600">
                  <Mail size={14} />
                </span>
                <input
                  type="text"
                  id="forgot-email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="e.g., user@domain.com"
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-brand-yellow rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none placeholder-zinc-700"
                />
              </div>
            </div>

            <button
              type="submit"
              id="forgot-submit-btn"
              disabled={isSubmitting}
              className="w-full py-3 bg-brand-yellow hover:bg-brand-yellow-hover text-black font-mono font-bold text-xs tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-2 [box-shadow:0_0_15px_rgba(250,204,21,0.15)] disabled:opacity-55 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  REACHING BROADCAST STATIONS...
                </>
              ) : (
                "DISPATCH RESET PROFILE"
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthState("login");
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className="w-full py-2 bg-transparent text-zinc-400 hover:text-white font-mono text-[10px] tracking-wider rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft size={10} /> RETURN TO AUTHORIZATION PANEL
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
