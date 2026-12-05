"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShieldCheck,
  UserCheck,
  Building2,
  RotateCcw,
  SlidersHorizontal,
  FilePlus2,
  LayoutDashboard,
  AlertTriangle,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";

export function DemoBannerAndNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, resetDemoData } = useDemoStore();

  const isInsurerRoute = pathname.startsWith("/insurer");
  const activeRole = isInsurerRoute ? "insurer" : role;

  const handleSwitchPortal = (target: "policyholder" | "insurer") => {
    setRole(target);
    if (target === "policyholder") {
      router.push("/claim");
    } else {
      router.push("/insurer");
    }
  };

  const handleReset = async () => {
    await resetDemoData();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
      {/* Persistent Demo Disclaimer Strip */}
      <div className="bg-navy-950 px-4 py-2 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <AlertTriangle className="h-3.5 w-3.5 text-accent-400 shrink-0" />
            <span>
              Demonstration only — integrations, verification outcomes, and
              illustrative scores are simulated using synthetic data.
            </span>
          </div>
          <button
            onClick={handleReset}
            title="Restore initial 3 demo claims and default rules"
            className="inline-flex items-center gap-1.5 rounded bg-navy-800 px-2.5 py-1 text-xs font-medium text-accent-400 transition hover:bg-navy-700"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Demo Data
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-navy-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-400 text-navy-950 shadow">
                <ShieldCheck className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold tracking-tight text-white">
                    Claim Ready
                  </span>
                  <span className="rounded bg-navy-700 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-400">
                    MVP Demo
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Connected Reimbursement Workflow
                </p>
              </div>
            </Link>

            {/* Contextual Portal Links */}
            {pathname !== "/" && (
              <nav className="hidden items-center gap-1 md:flex">
                {activeRole === "policyholder" ? (
                  <>
                    <Link
                      href="/claim"
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                        pathname === "/claim"
                          ? "bg-navy-800 text-accent-400"
                          : "text-slate-200 hover:bg-navy-800/60 hover:text-white"
                      }`}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      My Claims
                    </Link>
                    <Link
                      href="/claim/new"
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                        pathname === "/claim/new"
                          ? "bg-navy-800 text-accent-400"
                          : "text-slate-200 hover:bg-navy-800/60 hover:text-white"
                      }`}
                    >
                      <FilePlus2 className="h-4 w-4" />
                      New Claim
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/insurer"
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                        pathname === "/insurer"
                          ? "bg-navy-800 text-accent-400"
                          : "text-slate-200 hover:bg-navy-800/60 hover:text-white"
                      }`}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Claims Queue
                    </Link>
                    <Link
                      href="/insurer/rules"
                      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                        pathname === "/insurer/rules"
                          ? "bg-navy-800 text-accent-400"
                          : "text-slate-200 hover:bg-navy-800/60 hover:text-white"
                      }`}
                    >
                      <SlidersHorizontal className="h-4 w-4" />
                      Rules Configuration
                    </Link>
                  </>
                )}
              </nav>
            )}
          </div>

          {/* Instant Role Switcher for Live Presenter Walkthrough */}
          <div className="flex items-center gap-2 rounded-lg bg-navy-950 p-1 border border-navy-700">
            <button
              onClick={() => handleSwitchPortal("policyholder")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                activeRole === "policyholder" && pathname !== "/"
                  ? "bg-accent-400 text-navy-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Policyholder Portal
            </button>
            <button
              onClick={() => handleSwitchPortal("insurer")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                activeRole === "insurer" && pathname !== "/"
                  ? "bg-accent-400 text-navy-950 shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              Insurer Portal
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
