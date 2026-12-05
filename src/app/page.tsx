"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  UserCheck,
  Building2,
  ArrowRight,
  FileCheck2,
  SlidersHorizontal,
  Layers,
  Info,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function LandingPage() {
  const router = useRouter();
  const { setRole, state } = useDemoStore();

  const enterPortal = (role: "policyholder" | "insurer") => {
    setRole(role);
    router.push(role === "policyholder" ? "/claim" : "/insurer");
  };

  return (
    <div className="space-y-10 py-4">
      {/* Hero Section */}
      <section className="overflow-hidden rounded-2xl bg-navy-900 px-8 py-12 text-white shadow-xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-navy-800 px-3.5 py-1 text-xs font-semibold text-accent-400 border border-navy-700">
            <Layers className="h-3.5 w-3.5" />
            Interactive Two-Portal Product Demonstration
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From hospital discharge to structured insurer review — in one
            connected packet.
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Explore how <strong className="text-white">Claim Ready</strong>{" "}
            coordinates policyholder document assembly with configurable insurer
            assessment rules. Both portals share live demo state so you can
            submit a claim on one side and inspect rule-driven findings on the
            other.
          </p>
        </div>
      </section>

      {/* Dual Role Entry Cards */}
      <section className="grid gap-6 md:grid-cols-2">
        {/* Policyholder Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-navy-700 hover:shadow-md">
          <div className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
              <UserCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-navy-700">
                Experience 01
              </span>
              <h2 className="mt-1 text-2xl font-bold text-navy-950">
                Policyholder Portal
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Initiate a reimbursement claim, grant consent for simulated
              multi-source document collection (Hospital, Insurer, Identity,
              Uploads), preview the assembled packet, and submit for review.
            </p>
            <ul className="space-y-2 pt-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Guided claim wizard with sample scenarios
              </li>
              <li className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Animated 4-source document retrieval simulation
              </li>
              <li className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-emerald-600 shrink-0" />
                Packet readiness checklist & document previews
              </li>
            </ul>
          </div>

          <div className="pt-8">
            <button
              onClick={() => enterPortal("policyholder")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Enter Policyholder Portal
              <ArrowRight className="h-4 w-4 text-accent-400" />
            </button>
          </div>
        </div>

        {/* Insurer Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-navy-700 hover:shadow-md">
          <div className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-400 text-navy-950">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Experience 02
              </span>
              <h2 className="mt-1 text-2xl font-bold text-navy-950">
                Insurer Claims & Rules Portal
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Review incoming claim packets, inspect structured policy
              eligibility and billing findings with linked evidence documents,
              and adjust sample insurer rules to see assessments recalculate live.
            </p>
            <ul className="space-y-2 pt-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-navy-800 shrink-0" />
                {state.claims.length} active claims in shared queue (Scenarios
                A, B, C + new)
              </li>
              <li className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-navy-800 shrink-0" />
                Evidence-linked policy & document integrity findings
              </li>
              <li className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-navy-800 shrink-0" />
                Live rules editor (room cap, waiting period, exclusions)
              </li>
            </ul>
          </div>

          <div className="pt-8">
            <button
              onClick={() => enterPortal("insurer")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-400 px-5 py-3.5 text-sm font-semibold text-navy-950 shadow-sm transition hover:bg-accent-500"
            >
              Enter Insurer Portal
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Presenter Guide Footer */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
        <div className="flex items-start gap-3">
          <Info className="h-4 w-4 shrink-0 text-navy-800 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-slate-800">
              Presenter Note — Shared Demo State
            </p>
            <p>
              No login is required. You can switch between the Policyholder
              Portal and Insurer Portal at any time using the top navigation bar.
              All names, hospital bills, policy schedules, identity responses,
              and validity scores are synthetic demonstration artifacts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
