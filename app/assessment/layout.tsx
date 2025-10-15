"use client";

import type React from "react";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

const steps = [
  { href: "/assessment/applications", label: "1. Applications & Systems" },
  { href: "/assessment/database", label: "2. Database & Data" },
  { href: "/assessment/code", label: "3. Code & Logic" },
  { href: "/assessment/security", label: "4. Security & Compliance" },
  { href: "/assessment/readiness", label: "5. Human & Org" },
];

export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="min-h-dvh">
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="font-semibold hover:opacity-80 flex items-center gap-2 cursor-pointer"
          >
            <Image
              src="/Genpact-Logo.png"
              alt="Genpact Logo"
              width={250}
              height={150}
              className=""
            />
          </Link>
          {/* <nav className="w-full mt-4 md:mt-0 md:w-auto">
            <ol className="grid grid-cols-1 gap-2 md:flex md:flex-wrap md:items-center md:gap-3"> */}
          <nav className="flex items-center gap-2 md:gap-3 flex-wrap md:flex-nowrap w-full justify-end">
            <ol className="flex items-center gap-2 md:gap-3 whitespace-nowrap">
              {steps.map((s, idx) => {
                const active = pathname === s.href;
                const completedIndex = steps.findIndex(
                  (st) => st.href === pathname
                );
                const completed = completedIndex > idx;
                return (
                  <li key={s.href}>
                    <Link
                      href={completed || active ? s.href : "#"}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                        active && "bg-primary text-primary-foreground",
                        !active && "bg-secondary text-secondary-foreground",
                        !completed && !active && "opacity-80"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex size-5 items-center justify-center rounded-full border border-border text-xs",
                          active
                            ? "bg-primary-foreground text-primary"
                            : "bg-background"
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span className="hidden sm:inline">{s.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
        <div className="relative overflow-hidden">
          <div aria-hidden className="h-1 w-full bg-accent/40" />
          {/* previously: <img src="/subtle-header-pattern.jpg" alt="" className="hidden md:block w-full h-20 object-cover opacity-20" /> */}
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-8">{children}</main>
    </div>
  );
}
