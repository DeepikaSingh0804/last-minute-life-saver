import React from "react";
import NextNavbar from "../../components/NextNavbar";
import { FeaturesSection } from "../../components/LandingSubComponents";
import NextFooter from "../../components/NextFooter";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-between selection:bg-brand-yellow selection:text-black">
      <NextNavbar />
      <main className="flex-1">
        <div className="animate-in fade-in duration-400">
          <FeaturesSection />
        </div>
      </main>
      <NextFooter />
    </div>
  );
}
