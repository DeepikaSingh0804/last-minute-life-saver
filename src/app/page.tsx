import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./api/auth/[...nextauth]/route";
import NextNavbar from "../components/NextNavbar";
import { Hero, FeaturesSection, HowItWorksSection } from "../components/LandingSubComponents";
import NextFooter from "../components/NextFooter";

export default async function Home() {
  const session = await getServerSession(authOptions);
  const startUrl = session?.user ? "/dashboard" : "/signup";

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-between selection:bg-brand-yellow selection:text-black">
      <NextNavbar />
      <main className="flex-1">
        <div className="animate-in fade-in duration-500">
          <Hero 
          startUrl={startUrl}
          onStart={() => {}}
          />
          <FeaturesSection />
          <HowItWorksSection />
        </div>
      </main>
      <NextFooter />
    </div>
  );
}
