import React, { useState } from "react";
import { Terminal, ShieldAlert, Menu, X, LayoutDashboard, LogOut } from "lucide-react";

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  user: { email: string; name: string } | null;
  onLogout: () => void;
}

export default function Navbar({ currentView, onNavigate, user, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", view: "home" },
    { label: "Features", view: "features" },
    { label: "Pricing", view: "pricing" },
    { label: "About", view: "about" },
    { label: "Contact", view: "contact" }
  ];

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0ahp] backdrop-blur-md border-b border-[#222] bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2 cursor-pointer group"
            id="nav-logo"
          >
            <div className="p-1.5 bg-brand-yellow text-black rounded-md group-hover:rotate-12 transition-transform duration-300">
              <ShieldAlert size={20} className="stroke-[2.5]" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              LAST-MINUTE
              <span className="text-brand-yellow font-extrabold text-glow">LIFE SAVER</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  id={`nav-item-${item.view}`}
                  onClick={() => handleNavClick(item.view)}
                  className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-200 ${
                    isActive 
                      ? "text-brand-yellow font-semibold" 
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            {user && (
              <button
                id="nav-item-dashboard-direct"
                onClick={() => handleNavClick("dashboard")}
                className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  currentView === "dashboard"
                    ? "text-brand-yellow font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                }`}
              >
                <LayoutDashboard size={14} />
                Dashboard
              </button>
            )}
          </div>

          {/* Auth CTA / User Section */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-zinc-400 border-r border-[#222] pr-3">
                  {user.name.toUpperCase()}
                </span>
                <button
                  id="nav-logout"
                  onClick={onLogout}
                  className="px-3 py-1.5 text-xs font-medium font-mono text-zinc-400 hover:text-brand-yellow border border-[#333] hover:border-brand-yellow/50 rounded transition-all duration-300 flex items-center gap-1"
                >
                  <LogOut size={12} />
                  LOGOUT
                </button>
              </div>
            ) : (
              <>
                <button
                  id="nav-login"
                  onClick={() => handleNavClick("login")}
                  className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-950 transition-all duration-200"
                >
                  Login
                </button>
                <button
                  id="nav-signup"
                  onClick={() => handleNavClick("signup")}
                  className="px-4 py-2 text-sm font-bold bg-brand-yellow text-black hover:bg-brand-yellow-hover rounded-md font-display transition-all duration-300 glow-yellow"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0d0d0d] border-b border-[#222] animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  id={`mobile-nav-item-${item.view}`}
                  onClick={() => handleNavClick(item.view)}
                  className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    isActive 
                      ? "bg-zinc-900 text-brand-yellow font-bold border-l-2 border-brand-yellow pl-2" 
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            {user && (
              <button
                id="mobile-nav-dashboard"
                onClick={() => handleNavClick("dashboard")}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  currentView === "dashboard"
                    ? "bg-zinc-900 text-brand-yellow font-bold border-l-2 border-brand-yellow pl-2"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                Dashboard
              </button>
            )}

            <div className="pt-4 border-t border-[#222] mt-4 px-3 flex flex-col space-y-2">
              {user ? (
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm font-mono text-zinc-400">
                    {user.name}
                  </span>
                  <button
                    id="mobile-nav-logout"
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="px-3 py-1.5 text-xs font-mono border border-zinc-800 text-zinc-400 hover:text-brand-yellow rounded transition-all"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <button
                    id="mobile-nav-login"
                    onClick={() => handleNavClick("login")}
                    className="w-full py-2.5 text-center text-sm font-medium text-zinc-300 hover:text-white border border-zinc-800 rounded-md"
                  >
                    Login
                  </button>
                  <button
                    id="mobile-nav-signup"
                    onClick={() => handleNavClick("signup")}
                    className="w-full py-2.5 text-center text-sm font-bold bg-brand-yellow text-black hover:bg-brand-yellow-hover rounded-md font-display"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
