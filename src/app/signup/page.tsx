import React from "react";
import NextNavbar from "../../components/NextNavbar";
import NextAuthView from "../../components/NextAuthView";
import NextFooter from "../../components/NextFooter";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-between selection:bg-brand-yellow selection:text-black">
      <NextNavbar />
      <main className="flex-1">
        <div className="animate-in fade-in duration-400">
          <NextAuthView initialState="signup" />
        </div>
      </main>
      <NextFooter />
    </div>
  );
}
