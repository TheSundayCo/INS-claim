import {
  Claim,
  ClaimDocument,
  ClaimEvent,
  DemoStoreState,
  InsurerRulesConfig,
} from "@/types/claim";
import { evaluateClaimWithRules } from "./rulesEngine";

export const DEFAULT_RULES: InsurerRulesConfig = {
  room_rent_cap: 5000,
  waiting_period_days: 30,
  excluded_treatments: [
    "Cosmetic Surgery",
    "Dental Implants",
    "Experimental Stem Cell Therapy",
    "Routine Wellness Checkup",
  ],
  duplicate_invoice_check: true,
  medicine_variance_threshold_pct: 15,
  manual_review_amount_threshold: 100000,
  updated_at: "2026-12-04T09:00:00.000Z",
};

export function createDocumentsForClaim(
  claim: Claim,
  initialStatus: "Awaiting consent" | "Retrieved" = "Retrieved"
): ClaimDocument[] {
  const ts = initialStatus === "Retrieved" ? "04 Dec 2026, 10:14 AM (Simulated)" : "Pending consent";
  return [
    {
      id: `${claim.id}-doc-1`,
      claim_id: claim.id,
      document_type: "Final Hospital Bill",
      source_type: "Hospital",
      file_path: `/demo-docs/${claim.claim_ref.toLowerCase()}-final-bill.pdf`,
      display_name: `${claim.hospital_name.replace(/\s+/g, "_")}_Final_Bill.pdf`,
      retrieval_status: initialStatus,
      source_timestamp: ts,
      notes: "Hospital billing desk simulated feed",
      required: true,
      preview_content: `SIMULATED HOSPITAL FINAL BILL (DEMONSTRATION ONLY)
------------------------------------------------------------
Hospital: ${claim.hospital_name}
Claim Reference: ${claim.claim_ref}
Patient Name: ${claim.claimant_name}
Policy Number: ${claim.policy_number}
Admission Date: ${claim.admission_date}
Discharge Date: ${claim.discharge_date}
Diagnosis / Procedure: ${claim.diagnosis_label}

SUMMARY OF CHARGES:
1. Room & Nursing Charges (₹${claim.room_rate_per_night.toLocaleString("en-IN")}/night): ₹${(claim.room_rate_per_night * 3).toLocaleString("en-IN")}
2. Pharmacy & Consumables: ₹${claim.medicine_claimed.toLocaleString("en-IN")}
3. Surgeon, OT & Diagnostics: ₹${Math.max(0, claim.claimed_amount - claim.room_rate_per_night * 3 - claim.medicine_claimed).toLocaleString("en-IN")}
------------------------------------------------------------
TOTAL CLAIMED AMOUNT: ₹${claim.claimed_amount.toLocaleString("en-IN")}
Status: Synthetic demonstration document — not a real medical invoice.`,
    },
    {
      id: `${claim.id}-doc-2`,
      claim_id: claim.id,
      document_type: "Itemized Bill",
      source_type: "Hospital",
      file_path: `/demo-docs/${claim.claim_ref.toLowerCase()}-itemized-bill.pdf`,
      display_name: `Itemized_Breakup_${claim.claim_ref}.pdf`,
      retrieval_status: initialStatus,
      source_timestamp: ts,
      notes: "Line-item tariff & pharmacy schedule",
      required: true,
      preview_content: `SIMULATED ITEMIZED HOSPITAL STATEMENT
------------------------------------------------------------
Patient: ${claim.claimant_name} | Hospital: ${claim.hospital_name}
Room Category: Deluxe Private Room @ ₹${claim.room_rate_per_night.toLocaleString("en-IN")} per night (3 nights)
Pharmacy Total Billed: ₹${claim.medicine_claimed.toLocaleString("en-IN")} (Sample Reference Benchmark: ₹${claim.medicine_benchmark.toLocaleString("en-IN")})
${claim.duplicate_invoice_flag ? "WARNING NOTE (DEMO): Pharmacy Ref #INV-88412 also appears in uploaded receipts." : "Pharmacy Ref #INV-44019 verified against hospital dispatch log."}
------------------------------------------------------------
Note: Generated synthetic data for Claim Ready MVP demo.`,
    },
    {
      id: `${claim.id}-doc-3`,
      claim_id: claim.id,
      document_type: "Discharge Summary",
      source_type: "Hospital",
      file_path: `/demo-docs/${claim.claim_ref.toLowerCase()}-discharge.pdf`,
      display_name: `Discharge_Summary_${claim.claim_ref}.pdf`,
      retrieval_status: initialStatus,
      source_timestamp: ts,
      notes: "Clinical summary & admission dates",
      required: true,
      preview_content: `SIMULATED CLINICAL DISCHARGE SUMMARY
------------------------------------------------------------
Hospital: ${claim.hospital_name}
Patient: ${claim.claimant_name} (${claim.patient_detail_mismatch ? "Recorded Age: 41 Yrs [MISMATCH]" : "Recorded Age: 38 Yrs"})
Dates: ${claim.admission_date} to ${claim.discharge_date}
Primary Diagnosis: ${claim.diagnosis_label}
Course in Hospital: Patient admitted for ${claim.diagnosis_label}. Procedure completed without complications. Vitals stable at discharge.
------------------------------------------------------------
Demonstration document only.`,
    },
    {
      id: `${claim.id}-doc-4`,
      claim_id: claim.id,
      document_type: "Policy Schedule & Endorsements",
      source_type: "Insurer",
      file_path: `/demo-docs/${claim.claim_ref.toLowerCase()}-policy.pdf`,
      display_name: `${claim.insurer_name.replace(/\s+/g, "_")}_Policy_Schedule.pdf`,
      retrieval_status: initialStatus,
      source_timestamp: ts,
      notes: "Simulated insurer policy feed",
      required: true,
      preview_content: `SIMULATED INSURER POLICY SCHEDULE
------------------------------------------------------------
Insurer: ${claim.insurer_name}
Policy Number: ${claim.policy_number}
Policyholder: ${claim.claimant_name}
Policy Active Tenure: ${claim.policy_tenure_days} days
Sum Insured: ₹10,00,000
Sample Sub-limits: Room Rent Cap as per active demo rules configuration.
------------------------------------------------------------
Demonstration only — not actual insurer policy terms.`,
    },
    {
      id: `${claim.id}-doc-5`,
      claim_id: claim.id,
      document_type: "Claimant Identity Record",
      source_type: "Identity source",
      file_path: `/demo-docs/${claim.claim_ref.toLowerCase()}-identity.pdf`,
      display_name: `Simulated_Identity_Record_${claim.claimant_name.replace(/\s+/g, "_")}.pdf`,
      retrieval_status: initialStatus,
      source_timestamp: ts,
      notes: "Simulated identity source response (not real government verification)",
      required: true,
      preview_content: `SIMULATED IDENTITY SOURCE RESPONSE
------------------------------------------------------------
DISCLAIMER: Simulated demonstration record — NOT a real government or UIDAI verification.
Name on Record: ${claim.claimant_name}
Recorded Age: 38 Yrs
Policy Link Match: Confirmed (Simulated)
------------------------------------------------------------`,
    },
    {
      id: `${claim.id}-doc-6`,
      claim_id: claim.id,
      document_type: "Pharmacy & Prescription Receipts",
      source_type: "User uploads",
      file_path: `/demo-docs/${claim.claim_ref.toLowerCase()}-uploads.pdf`,
      display_name: `Supporting_Prescriptions_${claim.claim_ref}.pdf`,
      retrieval_status: initialStatus === "Retrieved" ? "Uploaded" : "Awaiting consent",
      source_timestamp: ts,
      notes: claim.duplicate_invoice_flag
        ? "Contains pharmacy receipt #INV-88412"
        : "Optional supporting prescriptions attached",
      required: false,
      preview_content: `USER UPLOADED SUPPORTING RECEIPTS (SEEDED DEMO)
------------------------------------------------------------
Claimant: ${claim.claimant_name}
Attached Receipt Ref: ${claim.duplicate_invoice_flag ? "INV-88412 (₹8,450) — Matches Hospital Pharmacy Entry" : "RX-2026-991 (₹1,250) — Post-discharge medication"}
------------------------------------------------------------`,
    },
  ];
}

export function buildInitialDemoState(): DemoStoreState {
  const seededClaims: Claim[] = [
    {
      id: "clm-101",
      claim_ref: "CLM-2026-101",
      claimant_name: "Ananya Rao",
      policy_number: "POL-HLTH-88410",
      insurer_name: "Arogya Shield General Insurance (Demo)",
      hospital_name: "Manipal Specialty Hospital, Bengaluru",
      admission_date: "2026-11-24",
      discharge_date: "2026-11-27",
      diagnosis_label: "Laparoscopic Appendectomy",
      claimed_amount: 84500,
      room_rate_per_night: 7000, // Exceeds ₹5,000 cap by ₹2,000/night
      medicine_claimed: 13200,
      medicine_benchmark: 12000, // +10% (within 15% cap, minor discrepancy)
      policy_tenure_days: 410,
      duplicate_invoice_flag: false,
      patient_detail_mismatch: false,
      status: "Review required",
      scenario_key: "A",
      consent_given: true,
      created_at: "2026-12-01T10:15:00.000Z",
    },
    {
      id: "clm-102",
      claim_ref: "CLM-2026-102",
      claimant_name: "Vikramaditya Nair",
      policy_number: "POL-HLTH-55209",
      insurer_name: "Arogya Shield General Insurance (Demo)",
      hospital_name: "Sahyadri Multispecialty Center, Pune",
      admission_date: "2026-11-28",
      discharge_date: "2026-12-01",
      diagnosis_label: "Acute Dengue Fever & Thrombocytopenia",
      claimed_amount: 118000,
      room_rate_per_night: 6500,
      medicine_claimed: 24500,
      medicine_benchmark: 18000, // +36% variance (> 15% threshold)
      policy_tenure_days: 620,
      duplicate_invoice_flag: true,
      patient_detail_mismatch: true,
      status: "Review required",
      scenario_key: "B",
      consent_given: true,
      created_at: "2026-12-02T14:30:00.000Z",
    },
    {
      id: "clm-103",
      claim_ref: "CLM-2026-103",
      claimant_name: "Meera Krishnan",
      policy_number: "POL-HLTH-90312",
      insurer_name: "Arogya Shield General Insurance (Demo)",
      hospital_name: "Aster Medcity Care, Kochi",
      admission_date: "2026-12-01",
      discharge_date: "2026-12-03",
      diagnosis_label: "Cosmetic Surgery — Rhinoplasty Revision",
      claimed_amount: 145000,
      room_rate_per_night: 4800,
      medicine_claimed: 9500,
      medicine_benchmark: 9200,
      policy_tenure_days: 18, // Also under 30-day waiting period!
      duplicate_invoice_flag: false,
      patient_detail_mismatch: false,
      status: "Review required",
      scenario_key: "C",
      consent_given: true,
      created_at: "2026-12-03T16:45:00.000Z",
    },
  ];

  const documents = seededClaims.flatMap((c) =>
    createDocumentsForClaim(c, "Retrieved")
  );

  const assessments = [];
  const findings = [];
  for (const claim of seededClaims) {
    const res = evaluateClaimWithRules(claim, DEFAULT_RULES, documents);
    assessments.push(res.assessment);
    findings.push(...res.findings);
  }

  const events: ClaimEvent[] = seededClaims.map((c) => ({
    id: `evt-${c.id}-1`,
    claim_id: c.id,
    event_type: "SUBMITTED",
    actor_label: c.claimant_name,
    message: `Claim packet ${c.claim_ref} submitted for insurer review.`,
    created_at: c.created_at,
  }));

  return {
    claims: seededClaims,
    documents,
    rules: DEFAULT_RULES,
    findings,
    assessments,
    events,
  };
}
