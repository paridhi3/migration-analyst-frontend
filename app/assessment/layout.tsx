"use client";

import type React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button"; // adjust import path

const steps = [
  { href: "/assessment/applications", label: "Applications & Systems" },
  { href: "/assessment/database", label: "Database & Data" },
  { href: "/assessment/code", label: "Code & Logic" },
  { href: "/assessment/security", label: "Security & Compliance" },
  { href: "/assessment/readiness", label: "Human & Org" },
  { href: "/assessment/report", label: "Migration Report" },
];

export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Top Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl flex items-center justify-between h-20">
          <div className="flex items-center h-full">
            <Link href="/" className="flex items-center cursor-pointer">
              <Image
                src="/Genpact-Logo.png"
                alt="Genpact Logo"
                width={250}
                height={150}
                className="pl-6 mx-auto cursor-pointer"
              />
            </Link>
            <h1 className="text-3xl font-extrabold ml-4">
              Migration Analyzer
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground cursor-pointer">
              How it works
            </a>
            <a href="#contact" className="hover:text-foreground cursor-pointer">
              Contact
            </a>
            <Link href="/assessment/applications">
              <Button size="sm" className="cursor-pointer">
                Start Assessment
              </Button>
            </Link>
          </nav>
        </div>
        <div aria-hidden className="h-1 w-full bg-accent/30" />
      </header>

      {/* Main layout: left nav + scrollable content */}
      <div className="flex flex-1">
        {/* Left Navigation Pane (fixed) */}
        <aside className="w-64 border-r border-border h-[calc(100vh-5rem)] sticky top-[5rem] flex flex-col">
          <nav className="flex-1 px-4 py-6 overflow-y-auto">
            <ol className="flex flex-col gap-2">
              {steps.map((s, idx) => {
                const active = pathname === s.href;
                const completedIndex = steps.findIndex(st => st.href === pathname);
                const completed = completedIndex > idx;
                return (
                  <li key={s.href}>
                    <Link
                      href={completed || active ? s.href : "#"}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-3 py-2 my-2 text-sm font-medium",
                        active && "bg-blue-800 text-primary-foreground",
                        !active && "bg-secondary text-secondary-foreground",
                        !completed && !active && "opacity-80"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex w-5 h-5 items-center justify-center rounded-full border border-border text-xs font-medium text-blue-800",
                          active && "bg-primary-foreground"
                        )}
                      >
                        {idx + 1}
                      </span>

                      <span>{s.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        {/* Main Content Area (scrollable) */}
        <main className="flex-1 px-6 py-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
