export type PortalRole = "policyholder" | "insurer";

export type ClaimStatus =
  | "Draft"
  | "Collecting documents"
  | "Ready to submit"
  | "Submitted for review"
  | "Processing"
  | "Review required"
  | "Ready for review"
  | "Reviewed";

export type SourceType =
  | "Hospital"
  | "Insurer"
  | "Identity source"
  | "User uploads";

export type RetrievalStatus =
  | "Awaiting consent"
  | "Connecting"
  | "Retrieved"
  | "Uploaded"
  | "Unavailable"
  | "Needs attention";

export type ScenarioKey = "A" | "B" | "C" | "CUSTOM";

export interface Claim {
  id: string;
  claim_ref: string;
  claimant_name: string;
  policy_number: string;
  insurer_name: string;
  hospital_name: string;
  admission_date: string;
  discharge_date: string;
  diagnosis_label: string;
  claimed_amount: number;
  room_rate_per_night: number;
  medicine_claimed: number;
  medicine_benchmark: number;
  policy_tenure_days: number;
  duplicate_invoice_flag: boolean;
  patient_detail_mismatch: boolean;
  status: ClaimStatus;
  scenario_key: ScenarioKey;
  consent_given: boolean;
  created_at: string;
}

export interface ClaimDocument {
  id: string;
  claim_id: string;
  document_type: string;
  source_type: SourceType;
  file_path: string;
  display_name: string;
  retrieval_status: RetrievalStatus;
  source_timestamp: string;
  notes: string;
  preview_content: string;
  required: boolean;
}

export interface InsurerRulesConfig {
  room_rent_cap: number;
  waiting_period_days: number;
  excluded_treatments: string[];
  duplicate_invoice_check: boolean;
  medicine_variance_threshold_pct: number;
  manual_review_amount_threshold: number;
  updated_at: string;
}

export type FindingCategory =
  | "Policy Eligibility & Limits"
  | "Document Integrity & Billing";

export type FindingSeverity = "High" | "Medium" | "Low" | "Pass";

export interface ClaimFinding {
  id: string;
  claim_id: string;
  category: FindingCategory;
  severity: FindingSeverity;
  title: string;
  explanation: string;
  observed_value: string;
  expected_value: string;
  rule_key: string;
  evidence_document_id: string;
}

export interface ClaimAssessment {
  id: string;
  claim_id: string;
  illustrative_score: number;
  assessment_label: string;
  summary: string;
  generated_at: string;
  is_simulated: boolean;
}

export interface ClaimEvent {
  id: string;
  claim_id: string;
  event_type: string;
  actor_label: string;
  message: string;
  created_at: string;
}

export interface DemoStoreState {
  claims: Claim[];
  documents: ClaimDocument[];
  rules: InsurerRulesConfig;
  findings: ClaimFinding[];
  assessments: ClaimAssessment[];
  events: ClaimEvent[];
}
