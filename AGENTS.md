# BUILD I-CLAIM — COMPLETE AI-POWERED INSURANCE REIMBURSEMENT MVP

Act as an expert UI/UX designer, frontend developer and AI product designer.

Build a complete, polished, interactive web application called **I-CLAIM**.

IMPORTANT: This is a frontend-only MVP demonstration. Do NOT build a real backend, external database, real AI integration or real hospital/insurance API connections.

I want a convincing working prototype that demonstrates how the complete I-Claim platform would function.

The AI must be SIMULATED using local JavaScript logic, predefined scenarios and structured dummy data. It must not be a static image or a simple chatbot with random responses.

The application must be interactive, consistent, and fully functional within the browser.

---

# 1. PRODUCT CONCEPT

I-Claim is an AI-powered health insurance reimbursement verification platform.

It connects three entities:

1. Patient
2. Hospital
3. Insurance Company

The system verifies health insurance reimbursement claims by comparing:

- Insurance policy conditions.
- Hospital bills.
- Discharge summaries.
- Medical expenses.
- Hospitalization information.
- Treatment information.

The AI verification engine identifies discrepancies, missing documents, policy violations and suspicious billing patterns.

It generates a structured claim verification report for the insurance company.

# 2. TECHNOLOGY

Use:
- React.
- TypeScript.
- Tailwind CSS.
- Lucide icons.
- Reusable components.
- Local JavaScript state.
- LocalStorage for persistence.

Do not use:
- Python backend.
- FastAPI.
- PostgreSQL.
- Firebase.
- Supabase.
- External APIs.
- Real LLM API calls.
- External hospital integrations.
- External insurance integrations.

Everything should run locally in the browser.

# 3. DESIGN AND USER EXPERIENCE

Create a premium, modern fintech/insurtech interface.

Design inspiration:
- Stripe dashboard.
- Linear.
- Modern enterprise banking software.
- Premium SaaS applications.

Visual direction:
- Dark navy and white.
- Subtle blue accents.
- Professional typography.
- Clean cards.
- Soft shadows.
- Rounded corners.
- Beautiful charts.
- Smooth transitions.
- Responsive layouts.

Avoid excessive gradients, unnecessary animations and overcrowded dashboards.

The application must look like a real startup product suitable for a college project demonstration and investor presentation.

Use the brand name I-CLAIM.

Include a small label: DEMO ENVIRONMENT.

# 4. APPLICATION ROLES

Create three separate dashboards:

A. PATIENT PORTAL
B. HOSPITAL PORTAL
C. INSURANCE COMPANY PORTAL

Create a demo login page where users can select their role and log in using predefined demo accounts.

Demo accounts:

Patient:
patient@iclaim.demo
Password: demo123

Hospital:
hospital@iclaim.demo
Password: demo123

Insurer:
insurer@iclaim.demo
Password: demo123

These are simulated credentials. Authentication should work locally.

# 5. DUMMY DATA

Create realistic Indian insurance demonstration data.

Use INR currency formatting.

Create:

- 8 fictional patients.
- 5 fictional insurance policies.
- 4 fictional hospitals.
- 3 fictional insurance providers.
- 12 sample reimbursement claims.
- 10 sample hospital invoices.
- Multiple discharge summaries.
- Multiple verification scenarios.

All information must be synthetic.

Example:

Patient: Arjun Sharma
Policy ID: POL-2026-1001
Insurance Provider: SecureLife Insurance
Sum Insured: ₹5,00,000
Policy Validity: 01 January 2026 – 31 December 2026
Room Eligibility: Non-AC Private Room
Room Rent Limit: ₹3,000/day
Co-payment: 10%

Create a variety of cases:
- Completely valid claim.
- Room category mismatch.
- Excess room rent.
- Duplicate billing.
- Incorrect bill calculation.
- Expired policy.
- Missing discharge summary.
- Admission date mismatch.
- Treatment requiring policy review.

Use consistent relationships between patients, policies, hospitals, invoices and claims.

# 6. PATIENT DASHBOARD

Build a fully interactive patient portal.

Dashboard should display:

- Welcome message.
- Active insurance policy.
- Total claims.
- Pending claims.
- Approved claims.
- Reimbursement history.
- Recent activities.

Main functionalities:

1. Enter policy ID.
2. Retrieve matching dummy policy information.
3. Display policy coverage and limitations.
4. Create a new reimbursement claim.
5. Select a fictional hospital.
6. Enter hospitalization details.
7. Upload sample documents or choose preloaded demo documents.
8. Submit claim.
9. Track claim progress.
10. View AI verification results.
11. View generated reports.

Make all interactions functional.

# 7. HOSPITAL DASHBOARD

Create a separate hospital portal.

Features:

- Hospital overview.
- Incoming verification requests.
- Patient admission details.
- Pending document requests.
- Verified claims.
- Verification history.

For each verification request, allow hospital staff to:

- Open claim details.
- Verify patient and admission details.
- Review invoice information.
- Confirm room category.
- Confirm admission and discharge dates.
- Upload or select a dummy bill.
- Upload or select a dummy discharge summary.
- Click Verify and Submit.

When submitted, update the corresponding claim in the shared local application state.

Show verification status:
- Pending.
- Verified.
- Requires Correction.

Clearly label hospital verification as SIMULATED.

# 8. INSURANCE COMPANY DASHBOARD

This should be the most comprehensive dashboard.

Create:

- Total claims received.
- Claims under review.
- Claims requiring investigation.
- Approved claims.
- Rejected claims.
- Total reimbursement amount.
- AI-generated discrepancy statistics.

Include:
- Claims table.
- Search.
- Filters.
- Date filters.
- Status filters.
- Risk-level filters.
- Claim detail pages.
- AI verification reports.

When an insurer opens a claim, display:

1. Patient information.
2. Insurance policy details.
3. Hospital details.
4. Hospitalization details.
5. Invoice details.
6. Discharge summary.
7. Uploaded documents.
8. AI analysis.
9. Discrepancy flags.
10. Claim history.

Allow insurer users to record a simulated decision:
- Approve.
- Partially approve.
- Reject.
- Request additional information.

Require a reason for the decision.

IMPORTANT: AI must never automatically make the final insurance decision. This belongs to the insurer.

# 9. SIMULATED AI VERIFICATION ENGINE

THIS IS THE MOST IMPORTANT PART OF THE PROJECT.

Create a dedicated AI verification engine using JavaScript.

It should simulate the behavior of a real AI-powered insurance verification system.

Do not generate completely random outputs.

Use deterministic logic based on actual dummy policy and claim data.

Create a function:

analyzeClaim(claim, policy, hospitalRecords)

The function must compare the information and return structured JSON.

Example response:

{
  "claimId": "CLM-2026-001",
  "analysisStatus": "completed",
  "riskLevel": "medium",
  "confidenceScore": 94,
  "summary": "Two discrepancies were identified during verification.",
  "checks": [],
  "flags": [],
  "missingDocuments": [],
  "recommendation": "Requires insurer review"
}

The simulated AI must perform the following checks:

A. POLICY VERIFICATION
- Policy validity.
- Sum insured.
- Waiting periods represented in demo data.
- Treatment exclusions represented in demo data.
- Room eligibility.
- Room rent limits.
- Co-payment.
- Deductibles.
- Applicable sub-limits.

B. BILL VERIFICATION
- Calculate invoice totals.
- Compare calculated total with declared total.
- Detect duplicate invoice numbers.
- Identify duplicate expense entries.
- Compare room charges with policy conditions.
- Identify unusually high expenses using predefined demo thresholds.

C. DOCUMENT VERIFICATION
- Compare patient details.
- Compare hospital details.
- Compare admission dates.
- Compare discharge dates.
- Compare diagnosis information.
- Identify missing documents.
- Identify conflicts between invoice and discharge summary.

D. RISK ANALYSIS
Classify findings into:
- Low.
- Medium.
- High.
- Critical.

Do not automatically label a discrepancy as fraud.

Use terms such as:
- Potential discrepancy.
- Requires investigation.
- Policy mismatch.
- Inconsistent documentation.

Every AI finding must include:
- Finding ID.
- Category.
- Severity.
- Description.
- Policy condition.
- Actual hospital record.
- Supporting evidence.
- Recommended action.

# 10. AI ANALYSIS EXPERIENCE

Create a visually impressive AI analysis interface.

When the user clicks "Run AI Verification", show an animated processing experience.

Display sequential stages:

1. Initializing verification engine.
2. Reading insurance policy.
3. Analyzing hospital invoice.
4. Checking discharge summary.
5. Comparing policy conditions.
6. Detecting discrepancies.
7. Generating final verification report.

Use a realistic progress bar and processing indicators.

After completion, display:

- AI confidence score.
- Overall risk level.
- Number of checks completed.
- Number of discrepancies.
- Missing documents.
- Verification summary.
- Detailed findings.
- Evidence supporting each finding.

Make the output look like a professional AI analysis report.

IMPORTANT:
The AI is simulated, not a real LLM. Clearly disclose this in the demo environment.

# 11. DOCUMENT UPLOAD AND EXTRACTION

Create an interactive document upload interface.

Supported document types:
- PDF.
- PNG.
- JPG.
- JPEG.

Create separate upload sections for:

- Hospital final bill.
- Itemized invoice.
- Discharge summary.
- Payment receipt.
- Medical reports.

For the MVP, simulate OCR extraction.

When a document is uploaded:
- Show filename.
- Show file size.
- Show document type.
- Show upload status.
- Display an extracted-data preview.

Use predefined extracted data for demo scenarios.

If an unsupported or unreadable file is uploaded, show an appropriate error instead of pretending that extraction succeeded.

Also provide preloaded sample documents so users can demonstrate the platform without uploading files.

# 12. CLAIM REPORT GENERATION

After AI verification, generate a professional claim report.

Include:

- I-Claim branding.
- Claim ID.
- Patient information.
- Policy information.
- Hospital information.
- Hospitalization details.
- Invoice summary.
- Verification results.
- AI confidence score.
- Risk classification.
- Discrepancy findings.
- Supporting evidence.
- Missing documents.
- Recommended action.
- Insurer decision status.

Allow users to preview and download the report as PDF.

The report must be generated from the actual selected claim data, not a static template.

# 13. DEMO SCENARIOS

Create at least five ready-to-run scenarios.

SCENARIO 1: CLEAN CLAIM
All policy conditions satisfied. No discrepancies.

SCENARIO 2: ROOM MISMATCH
Policy allows Non-AC private room, but hospital bill shows AC private room.

SCENARIO 3: DUPLICATE BILLING
Same invoice or expense appears more than once.

SCENARIO 4: POLICY EXPIRY
Hospitalization occurs outside the policy validity period.

SCENARIO 5: DOCUMENT MISMATCH
Admission or discharge dates differ between the hospital bill and discharge summary.

Allow the user to select a scenario and run AI verification.

Each scenario must generate its own appropriate and consistent results.

# 14. DATA PERSISTENCE

Use LocalStorage.

Persist:
- Demo login session.
- Claims.
- Hospital verification status.
- AI verification results.
- Insurer decisions.
- Activity history.

Add a Reset Demo Data option that restores the original sample dataset.

Ensure that actions performed in one dashboard appear in the other dashboards.

For example:
Patient submits claim → Hospital receives request → Hospital verifies documents → Insurer sees updated claim → Insurer records decision → Patient sees updated status.

This complete workflow is essential.

# 15. NAVIGATION

Use a professional sidebar navigation.

Patient:
- Overview
- My Policies
- New Claim
- My Claims
- AI Reports
- Profile

Hospital:
- Overview
- Verification Requests
- Documents
- Verified Claims
- History

Insurer:
- Overview
- All Claims
- AI Verification
- Investigation Queue
- Reports
- Analytics

# 16. FINAL QUALITY REQUIREMENTS

The application must:

- Be fully responsive.
- Have working navigation.
- Have functional buttons.
- Have working forms and validation.
- Have realistic sample data.
- Have consistent claim status updates.
- Have working AI simulation.
- Have working report generation.
- Have persistent local state.
- Avoid broken links and empty pages.
- Avoid placeholder buttons.
- Include loading, empty, success and error states.

Do not just create a beautiful landing page.

Build the complete working application.

Before finishing, test the entire demonstration workflow from patient login to hospital verification to AI analysis to insurer decision to patient status update.

The final result should look and feel like a polished, investor-ready insurtech MVP.

**CORE REQUIREMENT: NO REAL BACKEND, NO REAL AI API, NO REAL EXTERNAL CONNECTIONS. SIMULATE THE COMPLETE PRODUCT EXPERIENCE USING LOCAL DATA AND FUNCTIONAL JAVASCRIPT LOGIC.**
