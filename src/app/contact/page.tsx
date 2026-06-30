import React from "react";
import NextNavbar from "../../components/NextNavbar";
import ContactView from "../../components/ContactView";
import NextFooter from "../../components/NextFooter";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-between selection:bg-brand-yellow selection:text-black">
      <NextNavbar />
      <main className="flex-1">
        <div className="animate-in fade-in duration-400">
          <ContactView />
        </div>
      </main>
      <NextFooter />
    </div>
  );
}
