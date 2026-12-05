"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Plus,
  X,
} from "lucide-react";
import { useDemoStore } from "@/context/DemoStoreContext";

export default function InsurerRulesPage() {
  const { state, updateRulesAndReevaluate } = useDemoStore();

  const [roomRentCap, setRoomRentCap] = useState(
    String(state.rules.room_rent_cap)
  );
  const [waitingPeriod, setWaitingPeriod] = useState(
    String(state.rules.waiting_period_days)
  );
  const [excludedTreatments, setExcludedTreatments] = useState<string[]>(
    state.rules.excluded_treatments
  );
  const [newExclusionInput, setNewExclusionInput] = useState("");
  const [duplicateCheck, setDuplicateCheck] = useState(
    state.rules.duplicate_invoice_check
  );
  const [medicineVariance, setMedicineVariance] = useState(
    String(state.rules.medicine_variance_threshold_pct)
  );
  const [manualReviewAmount, setManualReviewAmount] = useState(
    String(state.rules.manual_review_amount_threshold)
  );
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setRoomRentCap(String(state.rules.room_rent_cap));
    setWaitingPeriod(String(state.rules.waiting_period_days));
    setExcludedTreatments(state.rules.excluded_treatments);
    setDuplicateCheck(state.rules.duplicate_invoice_check);
    setMedicineVariance(String(state.rules.medicine_variance_threshold_pct));
    setManualReviewAmount(String(state.rules.manual_review_amount_threshold));
  }, [state.rules]);

  const addExclusion = () => {
    const trimmed = newExclusionInput.trim();
    if (!trimmed) return;
    if (!excludedTreatments.includes(trimmed)) {
      setExcludedTreatments([...excludedTreatments, trimmed]);
    }
    setNewExclusionInput("");
  };

  const removeExclusion = (item: string) => {
    setExcludedTreatments(excludedTreatments.filter((t) => t !== item));
  };

  const handleSaveAndRerun = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateRulesAndReevaluate({
      room_rent_cap: Math.max(0, Number(roomRentCap) || 0),
      waiting_period_days: Math.max(0, Number(waitingPeriod) || 0),
      excluded_treatments: excludedTreatments,
      duplicate_invoice_check: duplicateCheck,
      medicine_variance_threshold_pct: Math.max(
        0,
        Number(medicineVariance) || 0
      ),
      manual_review_amount_threshold: Math.max(
        0,
        Number(manualReviewAmount) || 0
      ),
      updated_at: new Date().toISOString(),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 4000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/insurer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Claims Queue
        </Link>
        <span className="text-xs font-medium text-slate-500">
          Sample Rules Engine Configuration
        </span>
      </div>

      {/* Explicit Sample Disclaimer */}
      <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
        <span>
          <strong>Sample Configuration Only:</strong> All rule thresholds below
          are demonstration parameters, not actual insurer policy terms or
          actuarial underwriting rules.
        </span>
      </div>

      {savedBanner && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-medium text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>
              Demo rules saved and all claim assessments recalculated!
            </span>
          </div>
          <Link
            href="/insurer"
            className="text-xs font-bold underline text-emerald-950"
          >
            View Updated Claims →
          </Link>
        </div>
      )}

      <form
        onSubmit={handleSaveAndRerun}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-bold text-navy-950">
            Demo Insurer Rules Configuration
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Modify thresholds and click <strong>Save & Re-run Demo Checks</strong>{" "}
            to immediately update findings across all claims.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Room Rent Cap */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Room Rent Cap (₹ per night) — Sample
            </label>
            <input
              type="number"
              min={0}
              value={roomRentCap}
              onChange={(e) => setRoomRentCap(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
            />
            <p className="mt-1 text-xs text-slate-500">
              Default: ₹5,000/night. Raising to ₹7,500 clears Scenario A&apos;s
              room cap finding.
            </p>
          </div>

          {/* Waiting Period */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Initial Waiting Period (Days) — Sample
            </label>
            <input
              type="number"
              min={0}
              value={waitingPeriod}
              onChange={(e) => setWaitingPeriod(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
            />
            <p className="mt-1 text-xs text-slate-500">
              Default: 30 days (demo value).
            </p>
          </div>

          {/* Medicine Variance Threshold */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Medicine Price Variance Threshold (%) — Sample
            </label>
            <input
              type="number"
              min={0}
              max={200}
              value={medicineVariance}
              onChange={(e) => setMedicineVariance(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
            />
            <p className="mt-1 text-xs text-slate-500">
              Default: 15% (demo value). Flags pharmacy bills exceeding
              benchmark.
            </p>
          </div>

          {/* Manual Review Threshold */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Claim Amount Threshold for Manual Review (₹) — Sample
            </label>
            <input
              type="number"
              min={0}
              value={manualReviewAmount}
              onChange={(e) => setManualReviewAmount(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
            />
            <p className="mt-1 text-xs text-slate-500">
              Default: ₹1,00,000 (configurable demo amount).
            </p>
          </div>
        </div>

        {/* Duplicate Invoice Toggle */}
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <div className="text-sm font-bold text-slate-900">
              Duplicate Invoice Check (Sample Rule)
            </div>
            <div className="text-xs text-slate-600">
              Flags repeated invoice numbers across hospital bills and uploaded
              receipts.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDuplicateCheck(!duplicateCheck)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
              duplicateCheck ? "bg-navy-900" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                duplicateCheck ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Excluded Treatments Tag List */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Configured Excluded Treatments (Sample List)
          </label>
          <div className="flex flex-wrap gap-2">
            {excludedTreatments.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeExclusion(item)}
                  className="text-slate-500 hover:text-rose-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add excluded procedure keyword (e.g. Lasik)..."
              value={newExclusionInput}
              onChange={(e) => setNewExclusionInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addExclusion();
                }
              }}
              className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-800 focus:outline-none"
            />
            <button
              type="button"
              onClick={addExclusion}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-accent-400 px-6 py-3 text-sm font-bold text-navy-950 shadow-sm hover:bg-accent-500"
          >
            <RefreshCw className="h-4 w-4" />
            Save & Re-run Demo Checks
          </button>
        </div>
      </form>
    </div>
  );
}
