"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  Send,
  ArrowLeft,
  Building2,
  FileCheck2,
  ExternalLink,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";
import { ClaimDocument } from "@/types/claim";
import { DocumentPreviewModal } from "@/components/DocumentPreviewModal";
import { StatusBadge } from "@/components/StatusBadge";

export default function ClaimPacketReviewPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { state, submitClaimPacket, setRole } = useDemoStore();
  const [previewDoc, setPreviewDoc] = useState<ClaimDocument | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const claim = state.claims.find((c) => c.id === params.id);
  const claimDocs = state.documents.filter((d) => d.claim_id === params.id);

  if (!claim) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-600">Claim not found.</p>
      </div>
    );
  }

  const requiredDocs = claimDocs.filter((d) => d.required);
  const allRequiredReady = requiredDocs.every(
    (d) =>
      d.retrieval_status === "Retrieved" || d.retrieval_status === "Uploaded"
  );

  const isAlreadySubmitted =
    claim.status === "Submitted for review" ||
    claim.status === "Review required" ||
    claim.status === "Reviewed";

  const handleSubmitPacket = async () => {
    await submitClaimPacket(claim.id);
    setJustSubmitted(true);
  };

  const openInInsurerPortal = () => {
    setRole("insurer");
    router.push(`/insurer/claims/${claim.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href={`/claim/${claim.id}/collection`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Document Collection
        </Link>
        <span className="text-xs font-semibold text-slate-500">
          Step 3 of 3 — Packet Preview & Submission
        </span>
      </div>

      {/* Submission Confirmation Banner */}
      {(justSubmitted || isAlreadySubmitted) && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-bold text-emerald-950">
                  Claim Packet Submitted — Reference {claim.claim_ref}
                </h2>
                <p className="mt-1 text-sm text-emerald-800">
                  Status updated to <strong>{claim.status}</strong>. This exact
                  claim packet and its documents are now visible in the Insurer
                  Portal.
                </p>
              </div>
            </div>

            <button
              onClick={openInInsurerPortal}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-navy-800"
            >
              Switch to Insurer View for This Claim
              <ExternalLink className="h-4 w-4 text-accent-400" />
            </button>
          </div>
        </div>
      )}

      {/* Main Packet Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Claimant Summary & Provenance Table */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-navy-800">
                  {claim.claim_ref}
                </span>
                <h1 className="text-xl font-bold text-navy-950">
                  Claim Packet Preview
                </h1>
              </div>
              <StatusBadge status={claim.status} />
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500">Claimant</dt>
                <dd className="font-semibold text-slate-900">
                  {claim.claimant_name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  Policy Number
                </dt>
                <dd className="font-semibold text-slate-900">
                  {claim.policy_number}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Insurer</dt>
                <dd className="font-semibold text-slate-900">
                  {claim.insurer_name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Hospital</dt>
                <dd className="font-semibold text-slate-900">
                  {claim.hospital_name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  Hospitalization Dates
                </dt>
                <dd className="font-semibold text-slate-900">
                  {claim.admission_date} to {claim.discharge_date}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  Treatment / Diagnosis
                </dt>
                <dd className="font-semibold text-slate-900">
                  {claim.diagnosis_label}
                </dd>
              </div>
              <div className="sm:col-span-2 rounded-xl bg-slate-50 p-3.5 border border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Total Claimed Reimbursement
                </span>
                <span className="text-xl font-bold text-navy-950">
                  ₹{claim.claimed_amount.toLocaleString("en-IN")}
                </span>
              </div>
            </dl>
          </div>

          {/* Document Provenance List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-navy-950">
              Assembled Documents & Source Provenance
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Every file displays its simulated source origin and retrieval
              timestamp.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="pb-3 font-semibold">Document</th>
                    <th className="pb-3 font-semibold">Source</th>
                    <th className="pb-3 font-semibold">Provenance Timestamp</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {claimDocs.map((doc) => (
                    <tr key={doc.id}>
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-slate-900">
                          {doc.document_type}
                        </div>
                        <div className="text-xs text-slate-500">
                          {doc.display_name}
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-xs font-medium text-slate-700">
                        {doc.source_type}
                      </td>
                      <td className="py-3 pr-3 text-xs text-slate-500">
                        {doc.source_timestamp}
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge status={doc.retrieval_status} />
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => setPreviewDoc(doc)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Preview
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Checklist & Submit Action */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-navy-950">
              <FileCheck2 className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base font-bold">Packet Readiness</h2>
            </div>

            <div className="mt-3 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
              {allRequiredReady
                ? "Complete — All required documents attached"
                : "Incomplete — Complete document collection first"}
            </div>

            <ul className="mt-4 space-y-2.5 text-xs">
              {claimDocs.map((doc) => {
                const ready =
                  doc.retrieval_status === "Retrieved" ||
                  doc.retrieval_status === "Uploaded";
                return (
                  <li
                    key={doc.id}
                    className="flex items-center justify-between text-slate-700"
                  >
                    <span>
                      {doc.document_type}{" "}
                      {!doc.required && (
                        <span className="text-slate-400">(Optional)</span>
                      )}
                    </span>
                    <span
                      className={
                        ready
                          ? "font-bold text-emerald-600"
                          : "font-semibold text-amber-600"
                      }
                    >
                      {ready ? "✓ Ready" : "Pending"}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-slate-200 pt-5">
              {!isAlreadySubmitted ? (
                <button
                  onClick={handleSubmitPacket}
                  disabled={!allRequiredReady}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-400 px-5 py-3.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-accent-500 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  Submit Packet to Insurer
                </button>
              ) : (
                <button
                  onClick={openInInsurerPortal}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <Building2 className="h-4 w-4 text-accent-400" />
                  Open in Insurer Portal
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <DocumentPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
