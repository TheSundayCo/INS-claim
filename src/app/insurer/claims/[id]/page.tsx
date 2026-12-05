"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  FileText,
  ShieldCheck,
  AlertTriangle,
  SlidersHorizontal,
  ClipboardCheck,
  Info,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";
import { ClaimDocument, ClaimFinding } from "@/types/claim";
import { DocumentPreviewModal } from "@/components/DocumentPreviewModal";
import { StatusBadge } from "@/components/StatusBadge";

export default function InsurerClaimDetailPage() {
  const params = useParams<{ id: string }>();
  const { state, markClaimReviewed } = useDemoStore();
  const [previewDoc, setPreviewDoc] = useState<ClaimDocument | null>(null);

  const claim = state.claims.find((c) => c.id === params.id);
  const assessment = state.assessments.find((a) => a.claim_id === params.id);
  const findings = state.findings.filter((f) => f.claim_id === params.id);
  const docs = state.documents.filter((d) => d.claim_id === params.id);

  if (!claim || !assessment) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-600">Claim record not found.</p>
        <Link
          href="/insurer"
          className="mt-4 inline-block text-sm font-semibold text-navy-900 underline"
        >
          Back to Claims Queue
        </Link>
      </div>
    );
  }

  const policyFindings = findings.filter(
    (f) => f.category === "Policy Eligibility & Limits"
  );
  const billingFindings = findings.filter(
    (f) => f.category === "Document Integrity & Billing"
  );

  const openEvidenceDoc = (docId: string) => {
    const found = docs.find((d) => d.id === docId) || docs[0];
    if (found) setPreviewDoc(found);
  };

  const renderFindingCard = (finding: ClaimFinding) => {
    const evidenceDoc = docs.find((d) => d.id === finding.evidence_document_id);
    return (
      <div
        key={finding.id}
        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <StatusBadge status={finding.severity} />
              <h4 className="text-sm font-bold text-slate-900">
                {finding.title}
              </h4>
            </div>
            <p className="text-xs text-slate-600">{finding.explanation}</p>
          </div>
          <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-slate-500 border border-slate-200">
            Rule: {finding.rule_key}
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 rounded-lg bg-white p-3 border border-slate-200 text-xs">
          <div>
            <span className="text-slate-500">Observed Value: </span>
            <span className="font-bold text-slate-900">
              {finding.observed_value}
            </span>
          </div>
          <div>
            <span className="text-slate-500">Expected (Sample Rule): </span>
            <span className="font-semibold text-navy-900">
              {finding.expected_value}
            </span>
          </div>
        </div>

        {evidenceDoc && (
          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="text-slate-500">
              Evidence: <strong>{evidenceDoc.document_type}</strong> (
              {evidenceDoc.source_type})
            </span>
            <button
              onClick={() => openEvidenceDoc(evidenceDoc.id)}
              className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:underline"
            >
              <Eye className="h-3.5 w-3.5" />
              Open Evidence Document
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/insurer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Insurer Queue
        </Link>

        <Link
          href="/insurer/rules"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Edit Demo Rules & Test Impact
        </Link>
      </div>

      {/* Claim Header & Illustrative Score */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-navy-900 px-2.5 py-0.5 font-mono text-xs font-bold text-accent-400">
                  {claim.claim_ref}
                </span>
                <StatusBadge status={claim.status} />
              </div>
              <h1 className="mt-2 text-2xl font-bold text-navy-950">
                {claim.claimant_name} — {claim.diagnosis_label}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {claim.hospital_name} • Policy {claim.policy_number}
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500">Claimed Amount</div>
              <div className="text-2xl font-bold text-navy-950">
                ₹{claim.claimed_amount.toLocaleString("en-IN")}
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3 text-xs">
            <div>
              <span className="text-slate-500 block">Admission / Discharge</span>
              <span className="font-semibold text-slate-900">
                {claim.admission_date} → {claim.discharge_date}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Insurer</span>
              <span className="font-semibold text-slate-900">
                {claim.insurer_name}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Policy Tenure (Demo)</span>
              <span className="font-semibold text-slate-900">
                {claim.policy_tenure_days} days active
              </span>
            </div>
          </div>
        </div>

        {/* Illustrative Validity Indicator Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-navy-800 bg-navy-900 p-6 text-white shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-400">
                Illustrative Validity Indicator
              </span>
              <span className="rounded bg-navy-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                Predefined Demo Score
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-4xl font-extrabold text-white">
                {assessment.illustrative_score}%
              </span>
              <StatusBadge status={assessment.assessment_label} />
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {assessment.summary}
            </p>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg bg-navy-950/80 p-2.5 text-[11px] text-slate-300 border border-navy-800">
            <Info className="h-3.5 w-3.5 text-accent-400 shrink-0 mt-0.5" />
            <span>
              Predefined demonstration score based on sample rules — not a
              statistically validated actuarial probability.
            </span>
          </div>
        </div>
      </div>

      {/* Two Separate Finding Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Section 1: Policy Eligibility & Limits */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <ShieldCheck className="h-5 w-5 text-navy-900" />
            <div>
              <h2 className="text-base font-bold text-navy-950">
                Policy Eligibility & Limits Findings
              </h2>
              <p className="text-xs text-slate-500">
                Evaluated against active sample policy thresholds
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {policyFindings.map(renderFindingCard)}
          </div>
        </div>

        {/* Section 2: Document Integrity & Billing */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <div>
              <h2 className="text-base font-bold text-navy-950">
                Document Integrity & Billing Findings
              </h2>
              <p className="text-xs text-slate-500">
                Cross-document line-item and identity consistency checks
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {billingFindings.length > 0 ? (
              billingFindings.map(renderFindingCard)
            ) : (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                No billing anomalies or document mismatches flagged under current
                sample rules.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submitted Claim Packet Documents */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-navy-950">
          Submitted Claim Packet Documents ({docs.length})
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Identical document bundle assembled and submitted in the Policyholder
          Portal.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 text-navy-800 shrink-0" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-900">
                    {doc.document_type}
                  </div>
                  <div className="truncate text-[11px] text-slate-500">
                    {doc.source_type}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setPreviewDoc(doc)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-100 shrink-0"
              >
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Final Handoff Banner (No Auto Approve / Reject / Payout per PRD) */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-300 bg-slate-100 p-6">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="h-6 w-6 text-navy-900 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-navy-950">
              {claim.status === "Reviewed"
                ? "Review packet prepared — insurer decision pending"
                : "Ready for Insurer Adjudicator Handoff"}
            </h3>
            <p className="text-xs text-slate-600">
              In accordance with MVP scope, Claim Ready prepares structured
              evidence and rule findings without automated claim approval,
              rejection, or payout execution.
            </p>
          </div>
        </div>

        {claim.status !== "Reviewed" && (
          <button
            onClick={() => markClaimReviewed(claim.id)}
            className="rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-800"
          >
            Mark Review Packet Prepared
          </button>
        )}
      </div>

      <DocumentPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
