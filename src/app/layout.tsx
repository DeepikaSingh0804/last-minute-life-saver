import React from "react";
import type { Metadata } from "next";
import "../index.css";
import Providers from "../components/Providers";

export const metadata: Metadata = {
  title: {
    default: "Last-Minute Life Saver | AI-Powered Task Prioritization & Crunch-Time Scheduler",
    template: "%s | Last-Minute Life Saver",
  },
  description: "Beat impending deadlines with Last-Minute Life Saver. Our advanced Gemini AI triages your tasks, builds tactical hour-by-hour emergency schedules, and safeguards your high-stakes deliverables.",
  keywords: [
    "productivity assistant",
    "task prioritization",
    "deadline manager",
    "crunch time scheduler",
    "AI scheduling",
    "Pomodoro sprints",
    "habit builder",
    "goal tracker",
    "study planner",
    "Gemini AI"
  ],
  authors: [{ name: "Last-Minute Life Saver" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://last-minute-life-saver-697119576339.asia-southeast1.run.app",
  },
  openGraph: {
    type: "website",
    url: "https://last-minute-life-saver-697119576339.asia-southeast1.run.app",
    title: "Last-Minute Life Saver | AI Task Prioritization & Crunch-Time Scheduler",
    description: "Beat impending deadlines with Last-Minute Life Saver. Our advanced Gemini AI triages your tasks, builds tactical hour-by-hour emergency schedules, and safeguards your high-stakes deliverables.",
    siteName: "Last-Minute Life Saver",
    images: [
      {
        url: "https://last-minute-life-saver-697119576339.asia-southeast1.run.app/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Last-Minute Life Saver - AI Task Prioritization Tool",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Last-Minute Life Saver | AI Task Prioritization & Crunch-Time Scheduler",
    description: "Beat impending deadlines with Last-Minute Life Saver. Our advanced Gemini AI triages your tasks, builds tactical hour-by-hour emergency schedules, and safeguards your high-stakes deliverables.",
    images: ["https://last-minute-life-saver-697119576339.asia-southeast1.run.app/assets/og-image.png"],
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Last-Minute Life Saver",
              "operatingSystem": "All",
              "applicationCategory": "ProductivityApplication",
              "description": "An advanced AI-powered task prioritization engine and emergency hour-by-hour scheduler that rescues high-stakes deadlines.",
              "offers": {
                "@type": "Offer",
                "price": "0.00",
                "priceCurrency": "USD"
              },
              "featureList": [
                "AI Emergency Task Triaging",
                "Dynamic Hour-by-Hour Crunch Scheduler",
                "Durable Local & Cloud Progress Persistence",
                "Interactive Goal Setting & Habit Stacking",
                "Imminent Deadline Alarm Systems"
              ]
            })
          }}
        />
      </head>
      <body className="bg-dark-bg text-zinc-100 min-h-screen selection:bg-brand-yellow selection:text-black antialiased font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
