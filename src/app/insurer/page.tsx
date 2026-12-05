"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";
import { StatusBadge } from "@/components/StatusBadge";

export default function InsurerDashboardPage() {
  const { state } = useDemoStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredClaims = state.claims.filter((claim) => {
    const matchesSearch =
      claim.claim_ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.claimant_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.hospital_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.diagnosis_label.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || claim.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Insurer Claims Portal
          </span>
          <h1 className="mt-1 text-2xl font-bold text-navy-950">
            Incoming Reimbursement Claims
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Inspect submitted packets, simulated rule findings, and linked
            evidence documents.
          </p>
        </div>

        <Link
          href="/insurer/rules"
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-800"
        >
          <SlidersHorizontal className="h-4 w-4 text-accent-400" />
          Configure Demo Rules
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by claim ref, claimant, hospital, or diagnosis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-navy-800 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            "ALL",
            "Submitted for review",
            "Review required",
            "Reviewed",
          ].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                statusFilter === st
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {st === "ALL" ? "All Claims" : st}
            </button>
          ))}
        </div>
      </div>

      {/* Claims Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Claim Ref</th>
                <th className="px-5 py-3.5 font-semibold">Claimant & Diagnosis</th>
                <th className="px-5 py-3.5 font-semibold">Hospital</th>
                <th className="px-5 py-3.5 font-semibold">Claimed Amount</th>
                <th className="px-5 py-3.5 font-semibold">
                  Illustrative Assessment
                </th>
                <th className="px-5 py-3.5 font-semibold">Review Status</th>
                <th className="px-5 py-3.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredClaims.map((claim) => {
                const assessment = state.assessments.find(
                  (a) => a.claim_id === claim.id
                );
                const highFindings = state.findings.filter(
                  (f) => f.claim_id === claim.id && f.severity === "High"
                ).length;

                return (
                  <tr
                    key={claim.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="font-mono text-xs font-bold text-navy-900">
                        {claim.claim_ref}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500">
                        {new Date(claim.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top">
                      <div className="font-bold text-slate-900">
                        {claim.claimant_name}
                      </div>
                      <div className="text-xs text-slate-600">
                        {claim.diagnosis_label}
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top text-xs text-slate-700">
                      {claim.hospital_name}
                    </td>

                    <td className="px-5 py-4 align-top font-bold text-navy-950">
                      ₹{claim.claimed_amount.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4 align-top">
                      {assessment && (
                        <div className="space-y-1">
                          <StatusBadge status={assessment.assessment_label} />
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                            <span>
                              Demo score: {assessment.illustrative_score}%
                            </span>
                            {highFindings > 0 ? (
                              <span className="inline-flex items-center gap-0.5 font-semibold text-rose-700">
                                <AlertCircle className="h-3 w-3" />
                                {highFindings} flag(s)
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 text-emerald-700">
                                <CheckCircle2 className="h-3 w-3" />0 critical
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4 align-top">
                      <StatusBadge status={claim.status} />
                    </td>

                    <td className="px-5 py-4 align-top text-right">
                      <Link
                        href={`/insurer/claims/${claim.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                      >
                        Inspect
                        <ArrowRight className="h-3.5 w-3.5 text-accent-400" />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {filteredClaims.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-8 text-center text-sm text-slate-500"
                  >
                    No demo claims match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
