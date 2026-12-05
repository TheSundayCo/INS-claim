import {
  Claim,
  ClaimAssessment,
  ClaimDocument,
  ClaimFinding,
  InsurerRulesConfig,
} from "@/types/claim";

export function evaluateClaimWithRules(
  claim: Claim,
  rules: InsurerRulesConfig,
  documents: ClaimDocument[]
): { assessment: ClaimAssessment; findings: ClaimFinding[] } {
  const claimDocs = documents.filter((d) => d.claim_id === claim.id);
  const findDocId = (keyword: string) =>
    claimDocs.find((d) =>
      d.document_type.toLowerCase().includes(keyword.toLowerCase())
    )?.id ||
    claimDocs[0]?.id ||
    "doc-placeholder";

  const findings: ClaimFinding[] = [];
  let scoreDeduction = 0;

  // 1. Excluded treatments check
  const diagnosisLower = claim.diagnosis_label.toLowerCase();
  const matchedExclusion = rules.excluded_treatments.find((ex) =>
    diagnosisLower.includes(ex.trim().toLowerCase())
  );

  if (matchedExclusion) {
    findings.push({
      id: `find-${claim.id}-excl`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "High",
      title: "Configured Treatment Exclusion Matched",
      explanation: `Diagnosis "${claim.diagnosis_label}" matches configured sample exclusion "${matchedExclusion}".`,
      observed_value: claim.diagnosis_label,
      expected_value: "Covered non-excluded procedure",
      rule_key: "excluded_treatments",
      evidence_document_id: findDocId("Policy Schedule"),
    });
    scoreDeduction += 48;
  } else {
    findings.push({
      id: `find-${claim.id}-excl-pass`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "Pass",
      title: "Treatment Coverage Eligibility",
      explanation: `Diagnosis "${claim.diagnosis_label}" does not appear in the configured sample exclusion list.`,
      observed_value: claim.diagnosis_label,
      expected_value: "Not in excluded list",
      rule_key: "excluded_treatments",
      evidence_document_id: findDocId("Policy Schedule"),
    });
  }

  // 2. Waiting period check
  if (claim.policy_tenure_days < rules.waiting_period_days) {
    findings.push({
      id: `find-${claim.id}-wait`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "High",
      title: "Initial Waiting Period Not Completed",
      explanation: `Policy has been active for ${claim.policy_tenure_days} days, below the sample ${rules.waiting_period_days}-day waiting period.`,
      observed_value: `${claim.policy_tenure_days} days tenure`,
      expected_value: `>= ${rules.waiting_period_days} days`,
      rule_key: "waiting_period",
      evidence_document_id: findDocId("Policy Schedule"),
    });
    scoreDeduction += 42;
  } else {
    findings.push({
      id: `find-${claim.id}-wait-pass`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "Pass",
      title: "Waiting Period Satisfied",
      explanation: `Policy tenure (${claim.policy_tenure_days} days) satisfies the configured ${rules.waiting_period_days}-day sample waiting period.`,
      observed_value: `${claim.policy_tenure_days} days`,
      expected_value: `>= ${rules.waiting_period_days} days`,
      rule_key: "waiting_period",
      evidence_document_id: findDocId("Policy Schedule"),
    });
  }

  // 3. Room rent cap check
  if (claim.room_rate_per_night > rules.room_rent_cap) {
    const excess = claim.room_rate_per_night - rules.room_rent_cap;
    findings.push({
      id: `find-${claim.id}-room`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "Medium",
      title: "Room Rent Exceeds Configured Nightly Cap",
      explanation: `Billed room rent of ₹${claim.room_rate_per_night.toLocaleString("en-IN")}/night exceeds the sample cap by ₹${excess.toLocaleString("en-IN")}/night.`,
      observed_value: `₹${claim.room_rate_per_night.toLocaleString("en-IN")} / night`,
      expected_value: `<= ₹${rules.room_rent_cap.toLocaleString("en-IN")} / night`,
      rule_key: "room_rent_cap",
      evidence_document_id: findDocId("Itemized Bill"),
    });
    scoreDeduction += 2;
  } else {
    findings.push({
      id: `find-${claim.id}-room-pass`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "Pass",
      title: "Room Rent Within Configured Cap",
      explanation: `Billed room rent is within the sample ₹${rules.room_rent_cap.toLocaleString("en-IN")}/night threshold.`,
      observed_value: `₹${claim.room_rate_per_night.toLocaleString("en-IN")} / night`,
      expected_value: `<= ₹${rules.room_rent_cap.toLocaleString("en-IN")} / night`,
      rule_key: "room_rent_cap",
      evidence_document_id: findDocId("Itemized Bill"),
    });
  }

  // 4. High-value manual review threshold
  if (claim.claimed_amount >= rules.manual_review_amount_threshold) {
    findings.push({
      id: `find-${claim.id}-amt`,
      claim_id: claim.id,
      category: "Policy Eligibility & Limits",
      severity: "Low",
      title: "Manual Review Threshold Triggered",
      explanation: `Claimed amount of ₹${claim.claimed_amount.toLocaleString("en-IN")} meets or exceeds the ₹${rules.manual_review_amount_threshold.toLocaleString("en-IN")} sample review threshold.`,
      observed_value: `₹${claim.claimed_amount.toLocaleString("en-IN")}`,
      expected_value: `< ₹${rules.manual_review_amount_threshold.toLocaleString("en-IN")} for fast-track`,
      rule_key: "manual_review_threshold",
      evidence_document_id: findDocId("Final Bill"),
    });
  }

  // 5. Duplicate invoice check
  if (rules.duplicate_invoice_check && claim.duplicate_invoice_flag) {
    findings.push({
      id: `find-${claim.id}-dup`,
      claim_id: claim.id,
      category: "Document Integrity & Billing",
      severity: "High",
      title: "Possible Duplicate Pharmacy / Lab Invoice Detected",
      explanation:
        "Two line-item receipts share an identical invoice number (INV-88412) and amount across hospital and user-uploaded records.",
      observed_value: "Duplicate ref INV-88412",
      expected_value: "Unique invoice references",
      rule_key: "duplicate_invoice_check",
      evidence_document_id: findDocId("Pharmacy"),
    });
    scoreDeduction += 24;
  }

  // 6. Patient detail mismatch check
  if (claim.patient_detail_mismatch) {
    findings.push({
      id: `find-${claim.id}-mismatch`,
      claim_id: claim.id,
      category: "Document Integrity & Billing",
      severity: "High",
      title: "Patient Age / Name Spelling Variance Across Records",
      explanation:
        "Discharge summary records patient age as 41 yrs whereas the simulated identity record reflects 38 yrs.",
      observed_value: "Age 41 on Discharge Summary",
      expected_value: "Age 38 on Identity Record",
      rule_key: "identity_consistency",
      evidence_document_id: findDocId("Discharge Summary"),
    });
    scoreDeduction += 18;
  }

  // 7. Medicine price variance check
  const variancePct =
    claim.medicine_benchmark > 0
      ? Math.round(
          ((claim.medicine_claimed - claim.medicine_benchmark) /
            claim.medicine_benchmark) *
            100
        )
      : 0;

  if (variancePct > rules.medicine_variance_threshold_pct) {
    findings.push({
      id: `find-${claim.id}-med`,
      claim_id: claim.id,
      category: "Document Integrity & Billing",
      severity: variancePct > 25 ? "High" : "Medium",
      title: "Medicine Line-Item Variance Above Threshold",
      explanation: `Billed pharmacy items exceed the sample benchmark by ${variancePct}%, crossing the configured ${rules.medicine_variance_threshold_pct}% threshold.`,
      observed_value: `₹${claim.medicine_claimed.toLocaleString("en-IN")} (+${variancePct}%)`,
      expected_value: `<= +${rules.medicine_variance_threshold_pct}% over ₹${claim.medicine_benchmark.toLocaleString("en-IN")}`,
      rule_key: "medicine_variance_threshold",
      evidence_document_id: findDocId("Itemized Bill"),
    });
    scoreDeduction += variancePct > 25 ? 16 : 0;
  } else if (variancePct > 0) {
    findings.push({
      id: `find-${claim.id}-med-minor`,
      claim_id: claim.id,
      category: "Document Integrity & Billing",
      severity: "Low",
      title: "Minor Medicine Price Discrepancy (Within Tolerance)",
      explanation: `Billed pharmacy items vary by +${variancePct}% against sample reference pricing, within the ${rules.medicine_variance_threshold_pct}% sample threshold.`,
      observed_value: `₹${claim.medicine_claimed.toLocaleString("en-IN")} (+${variancePct}%)`,
      expected_value: `<= +${rules.medicine_variance_threshold_pct}% variance`,
      rule_key: "medicine_variance_threshold",
      evidence_document_id: findDocId("Itemized Bill"),
    });
  }

  // Calculate illustrative score & label
  const illustrative_score = Math.max(25, Math.min(99, 100 - scoreDeduction));

  const hasEligibilityIssue = findings.some(
    (f) =>
      f.category === "Policy Eligibility & Limits" && f.severity === "High"
  );
  const highCount = findings.filter((f) => f.severity === "High").length;
  const mediumCount = findings.filter((f) => f.severity === "Medium").length;

  let assessment_label = "Consistent — Ready for review";
  let summary =
    "All configured sample eligibility and billing checks passed within threshold.";

  if (hasEligibilityIssue) {
    assessment_label = "Eligibility exception";
    summary =
      "Claim triggers a configured sample policy exclusion or waiting-period rule. Reviewer verification required.";
  } else if (highCount >= 2 || illustrative_score < 65) {
    assessment_label = "Elevated review attention";
    summary =
      "Multiple billing or document integrity discrepancies flagged against configured sample rules.";
  } else if (highCount === 1 || mediumCount >= 1) {
    assessment_label = "Review required";
    summary =
      "Core policy eligibility passes; minor room-rent or line-item variances flagged for reviewer attention.";
  }

  return {
    assessment: {
      id: `assess-${claim.id}`,
      claim_id: claim.id,
      illustrative_score,
      assessment_label,
      summary,
      generated_at: new Date().toISOString(),
      is_simulated: true,
    },
    findings,
  };
}
