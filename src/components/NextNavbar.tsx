import React from "react";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../app/api/auth/[...nextauth]/route";
import { ShieldAlert, LayoutDashboard, LogOut, Menu, X } from "lucide-react";

export default async function NextNavbar() {
  const session = await getServerSession(authOptions);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "Pricing", path: "/pricing" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-dark-bg/90 backdrop-blur-md border-b border-[#222]">
      {/* Hidden checkbox for pure CSS mobile menu toggle */}
      <input type="checkbox" id="mobile-menu-checkbox" className="peer hidden" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group" id="nav-logo">
            <div className="p-1.5 bg-brand-yellow text-black rounded-md group-hover:rotate-12 transition-transform duration-300">
              <ShieldAlert size={20} className="stroke-[2.5]" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white flex items-center gap-1.5">
              LAST-MINUTE
              <span className="text-brand-yellow font-extrabold [text-shadow:0_0_8px_rgba(250,204,21,0.5)]">LIFE SAVER</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                id={`nav-item-${item.path === "/" ? "home" : item.path.slice(1)}`}
                href={item.path}
                className="px-3 py-2 rounded-md text-sm font-medium tracking-wide text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
            
            {session?.user && (
              <Link
                id="nav-item-dashboard-direct"
                href="/dashboard"
                className="px-3 py-2 rounded-md text-sm font-medium tracking-wide text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all duration-200 flex items-center gap-1.5"
              >
                <LayoutDashboard size={14} />
                Dashboard
              </Link>
            )}
          </div>

          {/* Auth CTA / User Section */}
          <div className="hidden md:flex items-center space-x-3">
            {session?.user ? (
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-zinc-400 border-r border-[#222] pr-3">
                  {(session.user.name || session.user.email || "USER").toUpperCase()}
                </span>
                <form action="/api/auth/signout" method="POST" className="inline m-0 p-0">
                  <button
                    type="submit"
                    id="nav-logout"
                    className="px-3 py-1.5 text-xs font-medium font-mono text-zinc-400 hover:text-brand-yellow border border-[#333] hover:border-brand-yellow/50 rounded transition-all duration-300 flex items-center gap-1 cursor-pointer bg-transparent"
                  >
                    <LogOut size={12} />
                    LOGOUT
                  </button>
                </form>
              </div>
            ) : (
              <>
                <Link
                  id="nav-login"
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-950 transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  id="nav-signup"
                  href="/signup"
                  className="px-4 py-2 text-sm font-bold bg-brand-yellow text-black hover:bg-brand-yellow-hover rounded-md font-display transition-all duration-300 [box-shadow:0_0_15px_rgba(250,204,21,0.15)]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger menu button using label for the peer checkbox */}
          <div className="md:hidden flex items-center">
            <label
              htmlFor="mobile-menu-checkbox"
              id="mobile-menu-toggle"
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 focus:outline-none transition-colors cursor-pointer select-none"
            >
              {/* Show hamburger icon when checkbox is unchecked, show X icon when checked */}
              <span className="peer-checked:hidden block">
                <Menu size={24} />
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Menu - shown when peer checkbox is checked */}
      <div className="hidden peer-checked:block md:hidden bg-[#0d0d0d] border-b border-[#222] animate-in slide-in-from-top duration-300">
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              id={`mobile-nav-item-${item.path === "/" ? "home" : item.path.slice(1)}`}
              href={item.path}
              className="block w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          
          {session?.user && (
            <Link
              id="mobile-nav-dashboard"
              href="/dashboard"
              className="block w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
          )}

          <div className="pt-4 border-t border-[#222] mt-4 px-3 flex flex-col space-y-2">
            {session?.user ? (
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-mono text-zinc-400">
                  {session.user.name}
                </span>
                <form action="/api/auth/signout" method="POST" className="inline m-0 p-0">
                  <button
                    type="submit"
                    id="mobile-nav-logout"
                    className="px-3 py-1.5 text-xs font-mono border border-zinc-800 text-zinc-400 hover:text-brand-yellow rounded transition-all bg-transparent cursor-pointer"
                  >
                    Logout
                  </button>
                </form>
              </div>
            ) : (
              <>
                <Link
                  id="mobile-nav-login"
                  href="/login"
                  className="w-full block text-center py-2.5 text-sm font-medium text-zinc-300 hover:text-white border border-zinc-800 rounded-md"
                >
                  Login
                </Link>
                <Link
                  id="mobile-nav-signup"
                  href="/signup"
                  className="w-full block text-center py-2.5 text-sm font-bold bg-brand-yellow text-black hover:bg-brand-yellow-hover rounded-md font-display"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
