"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  Shield,
  UserCheck,
  Upload,
  CheckCircle2,
  Loader2,
  Eye,
  ArrowRight,
  ArrowLeft,
  Lock,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";
import { ClaimDocument, SourceType } from "@/types/claim";
import { DocumentPreviewModal } from "@/components/DocumentPreviewModal";
import { StatusBadge } from "@/components/StatusBadge";

const SOURCE_GROUPS: {
  type: SourceType;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    type: "Hospital",
    title: "Hospital Records Source",
    subtitle: "Final bill, itemized tariff schedule, and discharge summary",
    icon: Building2,
  },
  {
    type: "Insurer",
    title: "Insurer Policy Source",
    subtitle: "Active policy schedule, coverage limits, and endorsements",
    icon: Shield,
  },
  {
    type: "Identity source",
    title: "Identity Source (Simulated)",
    subtitle:
      "Simulated claimant identity response — not a real government verification",
    icon: UserCheck,
  },
  {
    type: "User uploads",
    title: "Policyholder Supporting Uploads",
    subtitle: "Additional prescriptions, pharmacy bills, or local demo files",
    icon: Upload,
  },
];

export default function DocumentCollectionPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    state,
    completeSimulatedCollection,
    uploadCustomDemoFile,
  } = useDemoStore();

  const [consentChecked, setConsentChecked] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);
  const [connectingStage, setConnectingStage] = useState<string>("");
  const [previewDoc, setPreviewDoc] = useState<ClaimDocument | null>(null);
  const [customFileName, setCustomFileName] = useState("");

  const claim = state.claims.find((c) => c.id === params.id);
  const claimDocs = state.documents.filter((d) => d.claim_id === params.id);

  if (!claim) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-600">Claim record not found.</p>
        <Link
          href="/claim"
          className="mt-4 inline-block text-sm font-semibold text-navy-900 underline"
        >
          Return to My Claims
        </Link>
      </div>
    );
  }

  const allCollected =
    claim.consent_given ||
    claimDocs.every(
      (d) =>
        d.retrieval_status === "Retrieved" || d.retrieval_status === "Uploaded"
    );

  const triggerSimulatedRetrieval = async () => {
    if (!consentChecked) return;
    setIsSimulating(true);
    setConnectingStage("Connecting to simulated hospital & insurer endpoints...");
    await new Promise((r) => setTimeout(r, 650));
    setConnectingStage("Retrieving seeded bills, discharge summary & policy...");
    await new Promise((r) => setTimeout(r, 650));
    await completeSimulatedCollection(claim.id);
    setConnectingStage("");
    setIsSimulating(false);
  };

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadCustomDemoFile(claim.id, file.name);
    setCustomFileName(file.name);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/claim"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Claims
        </Link>
        <span className="text-xs font-semibold text-slate-500">
          Step 2 of 3 — Simulated Document Collection
        </span>
      </div>

      {/* Claim Header Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-navy-900 px-2.5 py-0.5 font-mono text-xs font-bold text-accent-400">
                {claim.claim_ref}
              </span>
              <h1 className="text-xl font-bold text-navy-950">
                {claim.claimant_name} — {claim.diagnosis_label}
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {claim.hospital_name} • {claim.admission_date} to{" "}
              {claim.discharge_date} • Claimed: ₹
              {claim.claimed_amount.toLocaleString("en-IN")}
            </p>
          </div>
          <StatusBadge
            status={allCollected ? "Documents Collected" : "Awaiting Consent"}
          />
        </div>

        {/* Consent Action Box */}
        {!allCollected ? (
          <div className="mt-6 rounded-xl border border-navy-800/20 bg-slate-50 p-5">
            <div className="flex items-start gap-3">
              <Lock className="h-5 w-5 text-navy-900 shrink-0 mt-0.5" />
              <div className="flex-1 space-y-3">
                <div>
                  <h2 className="text-sm font-bold text-navy-950">
                    Authorize Simulated Multi-Source Retrieval
                  </h2>
                  <p className="text-xs text-slate-600">
                    Confirm demo consent to simulate fetching hospital bills,
                    discharge summary, policy schedule, and simulated identity
                    confirmation.
                  </p>
                </div>

                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-navy-900"
                  />
                  I consent to simulated retrieval of claim documents for this
                  demonstration.
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={triggerSimulatedRetrieval}
                    disabled={!consentChecked || isSimulating}
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 disabled:opacity-50"
                  >
                    {isSimulating ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-accent-400" />
                        {connectingStage}
                      </>
                    ) : (
                      <>Fetch Simulated Documents</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5">
            <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
              <span>
                All 4 simulated source groups responded. Inspect any file below
                or proceed to packet preview.
              </span>
            </div>
            <button
              onClick={() => router.push(`/claim/${claim.id}/review`)}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Review Claim Packet
              <ArrowRight className="h-4 w-4 text-accent-400" />
            </button>
          </div>
        )}
      </div>

      {/* Four Source Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {SOURCE_GROUPS.map((group) => {
          const Icon = group.icon;
          const docs = claimDocs.filter((d) => d.source_type === group.type);

          return (
            <div
              key={group.type}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-950">
                        {group.title}
                      </h3>
                      <p className="text-xs text-slate-500">{group.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Documents inside this source */}
                <div className="mt-5 space-y-2.5">
                  {docs.map((doc) => {
                    const effectiveStatus = isSimulating
                      ? "Connecting"
                      : doc.retrieval_status;

                    return (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">
                            {doc.document_type}
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {doc.display_name}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <StatusBadge status={effectiveStatus} />
                          {(doc.retrieval_status === "Retrieved" ||
                            doc.retrieval_status === "Uploaded") && (
                            <button
                              onClick={() => setPreviewDoc(doc)}
                              title="Preview document"
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-100"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Preview
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optional local file upload UI on User uploads card */}
              {group.type === "User uploads" && (
                <div className="mt-4 border-t border-slate-200 pt-4">
                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:border-navy-800 hover:bg-slate-100">
                    <span>
                      {customFileName
                        ? `Attached: ${customFileName}`
                        : "+ Attach optional local demo file (PDF/JPG)"}
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 font-semibold text-navy-900 shadow-sm border border-slate-200">
                      Browse
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleLocalFileChange}
                    />
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <DocumentPreviewModal
        document={previewDoc}
        onClose={() => setPreviewDoc(null)}
      />
    </div>
  );
}
