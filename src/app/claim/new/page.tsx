"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";
import { ScenarioKey } from "@/types/claim";

export default function NewClaimWizardPage() {
  const router = useRouter();
  const { createClaim } = useDemoStore();

  const [claimantName, setClaimantName] = useState("Rohan Kulkarni");
  const [policyNumber, setPolicyNumber] = useState("POL-HLTH-77419");
  const [insurerName, setInsurerName] = useState(
    "Arogya Shield General Insurance (Demo)"
  );
  const [hospitalName, setHospitalName] = useState(
    "Apollo Specialty Hospital, Bengaluru"
  );
  const [admissionDate, setAdmissionDate] = useState("2026-11-29");
  const [dischargeDate, setDischargeDate] = useState("2026-12-02");
  const [diagnosisLabel, setDiagnosisLabel] = useState(
    "Laparoscopic Cholecystectomy"
  );
  const [claimedAmount, setClaimedAmount] = useState("92000");
  const [scenarioPreset, setScenarioPreset] = useState<ScenarioKey>("A");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const applyPreset = (preset: ScenarioKey) => {
    setScenarioPreset(preset);
    if (preset === "A") {
      setClaimantName("Rohan Kulkarni");
      setDiagnosisLabel("Laparoscopic Cholecystectomy");
      setClaimedAmount("92000");
    } else if (preset === "B") {
      setClaimantName("Siddharth Menon");
      setDiagnosisLabel("Severe Viral Pneumonia & Inpatient Care");
      setClaimedAmount("128000");
    } else if (preset === "C") {
      setClaimantName("Kavita Deshmukh");
      setDiagnosisLabel("Cosmetic Surgery — Scar Revision");
      setClaimedAmount("115000");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !claimantName.trim() ||
      !policyNumber.trim() ||
      !hospitalName.trim() ||
      !diagnosisLabel.trim() ||
      Number(claimedAmount) <= 0
    ) {
      setError("Please fill in all required claim and hospitalization fields.");
      return;
    }

    if (dischargeDate < admissionDate) {
      setError("Discharge date cannot be earlier than admission date.");
      return;
    }

    setSubmitting(true);
    const created = await createClaim({
      claimant_name: claimantName.trim(),
      policy_number: policyNumber.trim(),
      insurer_name: insurerName.trim(),
      hospital_name: hospitalName.trim(),
      admission_date: admissionDate,
      discharge_date: dischargeDate,
      diagnosis_label: diagnosisLabel.trim(),
      claimed_amount: Number(claimedAmount),
      scenario_preset: scenarioPreset,
    });

    router.push(`/claim/${created.id}/collection`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/claim"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Claims
        </Link>
        <span className="text-xs font-semibold text-slate-500">
          Step 1 of 3 — Claim Details
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="border-b border-slate-200 pb-5">
          <h1 className="text-2xl font-bold text-navy-950">
            Start Reimbursement Claim
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Enter hospitalization details to initiate simulated document
            collection across hospital, insurer, and identity sources.
          </p>
        </div>

        {/* Demo Scenario Quick-Fill Selector */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Demo Scenario Outcome Preset (Optional Quick-Fill)
          </div>
          <p className="mt-1 text-xs text-amber-800">
            Choose which underlying synthetic document profile this new claim
            should simulate when evaluated by the insurer rules engine:
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[
              {
                key: "A" as ScenarioKey,
                title: "Scenario A",
                desc: "Mostly consistent (minor room cap variance)",
              },
              {
                key: "B" as ScenarioKey,
                title: "Scenario B",
                desc: "Multiple discrepancies (duplicate bill & variance)",
              },
              {
                key: "C" as ScenarioKey,
                title: "Scenario C",
                desc: "Policy eligibility issue (exclusion / waiting period)",
              },
            ].map((item) => (
              <button
                type="button"
                key={item.key}
                onClick={() => applyPreset(item.key)}
                className={`rounded-lg border p-3 text-left transition ${
                  scenarioPreset === item.key
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-amber-200 bg-white text-slate-800 hover:border-amber-400"
                }`}
              >
                <div className="text-xs font-bold">{item.title}</div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    scenarioPreset === item.key
                      ? "text-slate-300"
                      : "text-slate-500"
                  }`}
                >
                  {item.desc}
                </div>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Claimant Name (Synthetic) *
              </label>
              <input
                type="text"
                value={claimantName}
                onChange={(e) => setClaimantName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Policy Number *
              </label>
              <input
                type="text"
                value={policyNumber}
                onChange={(e) => setPolicyNumber(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Insurer *
              </label>
              <input
                type="text"
                value={insurerName}
                onChange={(e) => setInsurerName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Hospital Name *
              </label>
              <input
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Admission Date *
              </label>
              <input
                type="date"
                value={admissionDate}
                onChange={(e) => setAdmissionDate(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Discharge Date *
              </label>
              <input
                type="date"
                value={dischargeDate}
                onChange={(e) => setDischargeDate(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Treatment / Diagnosis Label *
              </label>
              <input
                type="text"
                value={diagnosisLabel}
                onChange={(e) => setDiagnosisLabel(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
                Claimed Amount (₹) *
              </label>
              <input
                type="number"
                min={100}
                value={claimedAmount}
                onChange={(e) => setClaimedAmount(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
            <Link
              href="/claim"
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 disabled:opacity-50"
            >
              Continue to Document Collection
              <ArrowRight className="h-4 w-4 text-accent-400" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
