"use client";

import React from "react";
import Link from "next/link";
import {
  FilePlus2,
  ArrowRight,
  Building,
  Calendar,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";
import { StatusBadge } from "@/components/StatusBadge";

export default function PolicyholderDashboardPage() {
  const { state } = useDemoStore();

  return (
    <div className="space-y-8">
      {/* Top Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-navy-700">
            Policyholder Portal
          </span>
          <h1 className="mt-1 text-2xl font-bold text-navy-950">
            Reimbursement Claims
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Start a new reimbursement claim packet or inspect existing demo
            submissions.
          </p>
        </div>

        <Link
          href="/claim/new"
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
        >
          <FilePlus2 className="h-4 w-4 text-accent-400" />
          Start reimbursement claim
        </Link>
      </div>

      {/* Claims List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy-950">
            Demo Claims ({state.claims.length})
          </h2>
          <span className="text-xs text-slate-500">
            Shared with Insurer Portal in real time
          </span>
        </div>

        <div className="grid gap-4">
          {state.claims.map((claim) => {
            const docCount = state.documents.filter(
              (d) =>
                d.claim_id === claim.id &&
                (d.retrieval_status === "Retrieved" ||
                  d.retrieval_status === "Uploaded")
            ).length;

            const nextHref =
              claim.status === "Collecting documents"
                ? `/claim/${claim.id}/collection`
                : `/claim/${claim.id}/review`;

            return (
              <div
                key={claim.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-navy-800 bg-slate-100 px-2 py-0.5 rounded">
                      {claim.claim_ref}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      {claim.claimant_name}
                    </h3>
                    <StatusBadge status={claim.status} />
                    <span className="rounded bg-navy-900/5 px-2 py-0.5 text-[11px] font-medium text-navy-800">
                      Scenario {claim.scenario_key}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-700">
                    {claim.diagnosis_label}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Building className="h-3.5 w-3.5" />
                      {claim.hospital_name}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {claim.admission_date} → {claim.discharge_date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" />
                      {docCount} documents attached
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Claimed Amount</div>
                    <div className="text-lg font-bold text-navy-950">
                      ₹{claim.claimed_amount.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <Link
                    href={nextHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
                  >
                    {claim.status === "Collecting documents"
                      ? "Continue Collection"
                      : "View Packet"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Helper note */}
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
        <span>
          Tip for live demo: Click <strong>Start reimbursement claim</strong> to
          walk through consent-based simulated retrieval and submit a fresh
          claim to the Insurer Portal.
        </span>
      </div>
    </div>
  );
}
