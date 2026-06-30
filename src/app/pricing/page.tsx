import React from "react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import NextNavbar from "../../components/NextNavbar";
import PricingView from "../../components/PricingView";
import NextFooter from "../../components/NextFooter";

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ billing?: string }>;
}) {
  const resolvedParams = await searchParams;
  const billingPeriod = resolvedParams.billing === "annually" ? "annually" : "monthly";
  const session = await getServerSession(authOptions);
  const isLoggedIn = !!session?.user;

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col justify-between selection:bg-brand-yellow selection:text-black">
      <NextNavbar />
      <main className="flex-1">
        <div className="animate-in fade-in duration-400">
          <PricingView 
            currentPlan="Free"
            billingPeriod={billingPeriod}
            isLoggedIn={isLoggedIn}
            // onSelectPlan={(plan) => {console.log(plan);}}
          />
        </div>
      </main>
      <NextFooter />
    </div>
  );
}
