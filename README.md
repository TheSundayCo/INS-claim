<<<<<<< HEAD
# I-Claim — AI-Powered Health Insurance Reimbursement Platform

## 1. Project Overview

I-Claim is a web-based health insurance reimbursement platform designed to automate and simplify the reimbursement claim verification process.

The platform aims to reduce fraudulent claims, minimize manual document verification, identify policy violations and improve transparency between patients, hospitals and insurance companies.

The system will use AI-powered document processing and policy verification to compare hospital bills and discharge summaries against the patient's health insurance policy.

The platform will generate a structured claim verification report containing identified discrepancies, risk indicators and supporting evidence before forwarding the claim to the insurer for final assessment.

## 2. Project Objectives

The primary objectives of I-Claim are:

- Automate health insurance policy retrieval and verification.
- Obtain authentic hospital billing records and discharge summaries.
- Reduce dependence on manually uploaded and potentially manipulated documents.
- Cross-verify hospital expenses against insurance policy conditions.
- Identify billing inconsistencies and potential fraudulent activities.
- Automatically generate discrepancy flags and claim reports.
- Simplify reimbursement claim submission for patients.
- Provide insurers with a structured verification report to support claim assessment.

## 3. System Scope

The platform will initially focus exclusively on health insurance reimbursement claims.

It will support patients who receive treatment at hospitals where they pay their medical expenses themselves rather than using cashless insurance settlement.

The platform will consist of three primary interfaces:

1. Patient Web Application
2. Hospital Verification Portal
3. Insurance Company Dashboard

## 4. Proposed System Architecture

### 4.1 Patient Registration and Policy Retrieval

1. The patient accesses the I-Claim web application.
2. The patient enters their health insurance policy number or another supported policy identifier.
3. The system authenticates the patient and verifies their authority to access the policy.
4. The backend communicates with the relevant insurance provider through an authorized API or integration.
5. The system retrieves the patient's health insurance policy details.

**Policy information to retrieve:**

- Policyholder information.
- Policy number.
- Policy validity period.
- Sum insured.
- Room rent eligibility and limits.
- Covered medical treatments.
- Exclusions and waiting periods.
- Pre-hospitalization and post-hospitalization coverage.
- Co-payment conditions.
- Deductibles and applicable sub-limits.

The retrieved policy information will be converted into structured data for further verification.

*Note: Policy retrieval requires an authorized insurer integration. Entering a policy number alone does not grant access to insurance company databases.*

### 4.2 Hospital Information Retrieval

After retrieving the insurance policy, the platform will request authentic hospitalization and billing information directly from the hospital.

The primary objective is to establish the authenticity of medical bills and discharge summaries instead of depending exclusively on patient-uploaded documents.

The platform will support two hospital integration methods.

#### Method A: Direct Hospital API Integration

For hospitals that provide authorized API access:

1. The backend identifies the hospital's integration endpoint.
2. The patient provides the necessary hospitalization identifiers and authorizes record sharing.
3. The system sends an authenticated request to the hospital's Hospital Management Information System (HMIS).
4. The hospital verifies the patient and hospitalization details.
5. The hospital system returns the available authenticated records.

Expected information:

- Patient and admission identifiers.
- Hospital identification.
- Admission and discharge dates.
- Room category and room charges.
- Itemized medical bills.
- Pharmacy expenses.
- Laboratory and diagnostic expenses.
- Treatment and procedure details.
- Final invoice.
- Discharge summary.
- Payment receipts.

#### Method B: Hospital Verification Portal

For hospitals that do not provide API integration:

1. The patient creates a reimbursement claim.
2. I-Claim generates a hospital verification request.
3. The hospital receives the request through its registered portal account.
4. Authorized hospital staff authenticate and verify the patient and admission details.
5. Hospital staff upload or confirm the final bill, discharge summary and other requested records.
6. The system records the source, verification status and submission history.

The platform will maintain the distinction between API-authenticated records, hospital-staff-confirmed records and patient-uploaded documents.

### 4.3 Document Processing and AI Extraction

Once the required hospital documents are received, they will be processed by the document processing module.

The system will use Optical Character Recognition (OCR) and AI-based document understanding to extract structured information from:

- Hospital bills.
- Itemized invoices.
- Discharge summaries.
- Payment receipts.
- Medical reports.
- Prescriptions and relevant supporting documents.

The extracted information will include:

- Patient identity.
- Diagnosis.
- Admission and discharge dates.
- Room category.
- Duration of hospitalization.
- Medical procedures.
- Individual expense categories.
- Total billed amount.
- Hospital identification and invoice number.

The extracted information will be stored in a structured format and linked to its original document for traceability.

### 4.4 AI-Based Policy and Document Verification

This is the core functionality of I-Claim.

The AI verification engine will compare the retrieved insurance policy with the authenticated hospital records and extracted medical information.

The verification process will consist of the following checks:

**A. Policy Eligibility Verification**

- Verify whether the policy was valid during hospitalization.
- Check applicable waiting periods.
- Identify excluded treatments.
- Verify coverage limits and sub-limits.
- Check room eligibility and room rent limits.
- Identify co-payment and deductible conditions.

**B. Hospital Bill Verification**

- Compare individual expenses with applicable policy conditions.
- Check room charges against room eligibility.
- Identify expenses exceeding policy limits.
- Detect duplicate invoice numbers and suspicious duplicate charges.
- Verify invoice arithmetic and total amounts.
- Identify inconsistencies between hospital records and submitted documents.

**C. Discharge Summary Verification**

- Compare diagnosis and treatment information with the policy's coverage conditions.
- Check admission and discharge dates against billing records.
- Identify inconsistencies between the discharge summary and hospital bill.
- Identify missing or conflicting medical documentation.
- Flag treatments requiring additional medical or policy review.

The system must distinguish between confirmed discrepancies, potential fraud indicators and cases requiring further investigation.

### 4.5 Discrepancy Detection and Flag Generation

After verification, the system will generate a structured report containing all identified discrepancies.

Example:

**Scenario: Room Category Mismatch**

Insurance Policy:
- Eligible room category: Non-AC private room.
- Room rent limit: ₹3,000 per day.

Hospital Record:
- Actual room category: AC private room.
- Duration: 4 days.
- Actual room charges: ₹20,000.

Generated Flag:

- Flag ID: F001
- Category: Room Eligibility Mismatch
- Severity: Requires Review
- Policy Condition: Non-AC private room eligibility.
- Hospital Record: AC private room.
- Description: The room category recorded by the hospital exceeds the room category specified in the policy.
- Evidence: Hospital bill and room allocation record.
- Recommended Action: Insurer review according to applicable policy clauses.

Additional flag categories:

| Flag Category | Description |
|---|---|
| Room Mismatch | Hospital room category differs from policy eligibility. |
| Excess Room Rent | Room charges exceed applicable policy limits. |
| Treatment Exclusion | Treatment may fall under a policy exclusion. |
| Policy Expiry | Policy validity requires verification. |
| Duplicate Billing | Potential duplicate invoice or expense. |
| Bill Inconsistency | Differences in bill amounts or calculations. |
| Date Mismatch | Conflicting admission or discharge dates. |
| Medical Documentation Mismatch | Inconsistencies between medical records. |
| Missing Documents | Required claim documents are unavailable. |

Every flag must include its supporting evidence and the relevant policy condition.

### 4.6 Claim Report Generation and Insurer Submission

After the verification process is completed, the platform will generate a comprehensive reimbursement claim report.

The report will contain:

- Patient and policy information.
- Hospital information.
- Hospitalization details.
- Original hospital documents.
- Extracted billing information.
- AI verification results.
- Policy compliance results.
- Discrepancy flags.
- Supporting evidence.
- Missing information and pending verification requests.

The completed claim package will be forwarded to the insurance company through an authorized integration.

The insurer will receive the claim and its verification report through the insurer dashboard or supported claim submission interface.

**Important:** AI-generated reports will assist the insurer's assessment. The insurer retains responsibility for the final claim approval, partial approval or rejection.

## 5. User Roles and Interfaces

### 5.1 Patient Dashboard

Features:

- Patient registration and authentication.
- Health insurance policy identification.
- Policy information retrieval.
- Reimbursement claim creation.
- Hospital information submission.
- Consent management.
- Claim status tracking.
- Document and verification report access.

### 5.2 Hospital Dashboard

Features:

- Hospital registration and authentication.
- Incoming verification requests.
- Patient and admission verification.
- Hospital bill submission.
- Discharge summary submission.
- Room and billing information confirmation.
- Request status tracking.
- Hospital verification history.

### 5.3 Insurer Dashboard

Features:

- Incoming reimbursement claims.
- Policy information.
- Hospital information.
- AI verification reports.
- Discrepancy and risk flags.
- Original supporting documents.
- Claim review and investigation.
- Final claim decision recording.
- Claim processing history.

## 6. Proposed Technology Stack

| Component | Proposed Technology |
|---|---|
| Frontend | React / Next.js |
| Backend | Python / FastAPI |
| Database | PostgreSQL |
| AI Processing | LLM with structured output |
| OCR | PaddleOCR / Google Document AI |
| Policy Verification | Python-based rules engine |
| Document Storage | Secure object storage |
| Authentication | JWT / OTP / Role-Based Access Control |
| API Communication | REST APIs |
| Deployment | Docker |

## 7. Proposed System Modules

1. User Authentication and Authorization Module.
2. Insurance Policy Retrieval Module.
3. Claim Management Module.
4. Hospital API Integration Module.
5. Hospital Verification Portal Module.
6. Document Upload and Processing Module.
7. OCR and AI Extraction Module.
8. Policy Verification Engine.
9. Discrepancy and Fraud Indicator Detection Module.
10. Claim Report Generation Module.
11. Insurer Integration Module.
12. Audit and Activity Logging Module.

## 8. Security and Privacy Requirements

Since the platform handles sensitive medical and financial information, security must be incorporated throughout the architecture.

Requirements:

- Secure patient authentication.
- Explicit patient authorization for sharing medical records.
- Encrypted communication between systems.
- Secure document storage.
- Role-based access control.
- Hospital and insurer account verification.
- Audit logs for sensitive actions.
- Protection against unauthorized document modification.
- Secure API authentication.
- Appropriate data retention and deletion policies.
- Compliance with applicable Indian data protection and healthcare regulations.

Original hospital documents must be preserved for verification and audit purposes.

## 9. Non-Functional Requirements

**Performance**
- Efficient document processing.
- Responsive dashboards.
- Asynchronous processing for large documents.

**Reliability**
- Reliable claim status tracking.
- Error handling for unavailable hospital APIs.
- Retry mechanisms for failed integrations.

**Scalability**
- Architecture capable of supporting multiple hospitals and insurance providers.
- Modular integration architecture.

**Accuracy**
- Structured extraction with validation.
- Evidence-backed AI-generated flags.
- Deterministic policy calculations.
- Human review for uncertain or high-impact decisions.

**Interoperability**
- Support standardized API communication.
- Design for future ABDM and NHCX integration, subject to applicable onboarding and technical requirements.

## 10. MVP Development Scope

The initial prototype will simulate the interactions between patients, hospitals and insurers without requiring production access to real hospital or insurance databases.

The MVP will include:

1. Patient registration and claim creation.
2. Mock health insurance policy retrieval.
3. Mock hospital API integration.
4. Hospital verification portal.
5. Hospital bill and discharge summary upload.
6. OCR-based document extraction.
7. AI-powered document understanding.
8. Policy comparison and rule-based verification.
9. Automatic discrepancy flag generation.
10. Claim report generation.
11. Insurer dashboard and manual claim review.

All demonstration data will be synthetic.

Real hospital and insurer integrations will be implemented in later development phases following appropriate agreements, authorization and compliance assessments.

## 11. Expected Outcome

I-Claim aims to provide a centralized and intelligent reimbursement verification platform that connects patients, hospitals and insurance companies.

By retrieving authenticated hospital records, extracting relevant information and comparing medical expenses against insurance policy conditions, the platform will help identify inconsistencies, reduce manual verification effort and improve transparency in health insurance reimbursement processing.

**Core Product Vision:**

To make health insurance reimbursement more transparent, efficient and evidence-based through direct hospital record verification and AI-assisted policy compliance checking.
=======
# Claim Ready — MVP Demonstration Application

Two-portal reimbursement workflow demonstration (Policyholder Portal + Insurer Portal) with simulated document collection, rule configuration, and dynamic rule-driven assessment findings.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Supabase Integration (Optional)

Out of the box, the application works immediately with zero configuration using pre-seeded demo scenarios persisted in `localStorage` (with a one-click **Reset Demo Data** button in the header).

To connect a shared Supabase PostgreSQL database:
1. Run `supabase/schema.sql` in your Supabase SQL Editor.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
>>>>>>> a6457d3 (v1)
