"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  Claim,
  ClaimDocument,
  DemoStoreState,
  InsurerRulesConfig,
  PortalRole,
  ScenarioKey,
} from "@/types/claim";
import {
  buildInitialDemoState,
  createDocumentsForClaim,
} from "@/lib/seedData";
import { evaluateClaimWithRules } from "@/lib/rulesEngine";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const STORAGE_KEY = "claim_ready_mvp_state_v1";
const ROLE_KEY = "claim_ready_mvp_role_v1";

interface NewClaimInput {
  claimant_name: string;
  policy_number: string;
  insurer_name: string;
  hospital_name: string;
  admission_date: string;
  discharge_date: string;
  diagnosis_label: string;
  claimed_amount: number;
  scenario_preset: ScenarioKey;
}

interface DemoStoreContextValue {
  state: DemoStoreState;
  role: PortalRole;
  isHydrated: boolean;
  setRole: (role: PortalRole) => void;
  createClaim: (input: NewClaimInput) => Promise<Claim>;
  completeSimulatedCollection: (claimId: string) => Promise<void>;
  uploadCustomDemoFile: (
    claimId: string,
    fileName: string,
    notes?: string
  ) => void;
  submitClaimPacket: (claimId: string) => Promise<void>;
  updateRulesAndReevaluate: (newRules: InsurerRulesConfig) => Promise<void>;
  markClaimReviewed: (claimId: string) => void;
  resetDemoData: () => Promise<void>;
}

const DemoStoreContext = createContext<DemoStoreContextValue | undefined>(
  undefined
);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoStoreState>(() =>
    buildInitialDemoState()
  );
  const [role, setRoleState] = useState<PortalRole>("policyholder");
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DemoStoreState;
        if (parsed && Array.isArray(parsed.claims) && parsed.rules) {
          setState(parsed);
        }
      }
      const savedRole = window.localStorage.getItem(ROLE_KEY) as PortalRole;
      if (savedRole === "policyholder" || savedRole === "insurer") {
        setRoleState(savedRole);
      }
    } catch (e) {
      console.error("Failed to load demo state from localStorage:", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist to localStorage whenever state updates
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save demo state:", e);
    }
  }, [state, isHydrated]);

  const setRole = useCallback((newRole: PortalRole) => {
    setRoleState(newRole);
    try {
      window.localStorage.setItem(ROLE_KEY, newRole);
    } catch {}
  }, []);

  const createClaim = useCallback(
    async (input: NewClaimInput): Promise<Claim> => {
      const nextNum = 104 + state.claims.length;
      const id = `clm-${Date.now()}`;
      const claim_ref = `CLM-2026-${nextNum}`;

      // Apply scenario preset parameters so demo presenters can test A, B, or C easily
      let room_rate_per_night = 4500;
      let medicine_claimed = Math.round(input.claimed_amount * 0.14);
      let medicine_benchmark = Math.round(input.claimed_amount * 0.13);
      let policy_tenure_days = 365;
      let duplicate_invoice_flag = false;
      let patient_detail_mismatch = false;

      if (input.scenario_preset === "A") {
        room_rate_per_night = 7000;
        medicine_claimed = 13200;
        medicine_benchmark = 12000;
      } else if (input.scenario_preset === "B") {
        room_rate_per_night = 6500;
        medicine_claimed = 24000;
        medicine_benchmark = 17500;
        duplicate_invoice_flag = true;
        patient_detail_mismatch = true;
      } else if (input.scenario_preset === "C") {
        policy_tenure_days = 15;
      }

      const newClaim: Claim = {
        id,
        claim_ref,
        claimant_name: input.claimant_name,
        policy_number: input.policy_number,
        insurer_name: input.insurer_name,
        hospital_name: input.hospital_name,
        admission_date: input.admission_date,
        discharge_date: input.discharge_date,
        diagnosis_label: input.diagnosis_label,
        claimed_amount: Number(input.claimed_amount),
        room_rate_per_night,
        medicine_claimed,
        medicine_benchmark,
        policy_tenure_days,
        duplicate_invoice_flag,
        patient_detail_mismatch,
        status: "Collecting documents",
        scenario_key: input.scenario_preset,
        consent_given: false,
        created_at: new Date().toISOString(),
      };

      const initialDocs = createDocumentsForClaim(newClaim, "Awaiting consent");
      const { assessment, findings } = evaluateClaimWithRules(
        newClaim,
        state.rules,
        initialDocs
      );

      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.from("claims").insert({
            claim_ref: newClaim.claim_ref,
            claimant_name: newClaim.claimant_name,
            policy_number: newClaim.policy_number,
            insurer_name: newClaim.insurer_name,
            hospital_name: newClaim.hospital_name,
            admission_date: newClaim.admission_date,
            discharge_date: newClaim.discharge_date,
            diagnosis_label: newClaim.diagnosis_label,
            claimed_amount: newClaim.claimed_amount,
            status: newClaim.status,
            scenario_key: newClaim.scenario_key,
          });
        } catch (err) {
          console.warn("Supabase sync skipped:", err);
        }
      }

      setState((prev) => ({
        ...prev,
        claims: [newClaim, ...prev.claims],
        documents: [...prev.documents, ...initialDocs],
        assessments: [...prev.assessments, assessment],
        findings: [...prev.findings, ...findings],
        events: [
          {
            id: `evt-${Date.now()}`,
            claim_id: newClaim.id,
            event_type: "CREATED",
            actor_label: newClaim.claimant_name,
            message: `Initiated reimbursement claim ${newClaim.claim_ref}.`,
            created_at: new Date().toISOString(),
          },
          ...prev.events,
        ],
      }));

      return newClaim;
    },
    [state.claims.length, state.rules]
  );

  const completeSimulatedCollection = useCallback(async (claimId: string) => {
    const nowStr = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const stamp = `04 Dec 2026, ${nowStr} (Simulated)`;

    setState((prev) => {
      const updatedClaims = prev.claims.map((c) =>
        c.id === claimId
          ? {
              ...c,
              consent_given: true,
              status:
                c.status === "Collecting documents" || c.status === "Draft"
                  ? ("Ready to submit" as const)
                  : c.status,
            }
          : c
      );

      const updatedDocs: ClaimDocument[] = prev.documents.map((d) =>
        d.claim_id === claimId
          ? {
              ...d,
              retrieval_status:
                d.source_type === "User uploads" ? "Uploaded" : "Retrieved",
              source_timestamp: stamp,
            }
          : d
      );

      return {
        ...prev,
        claims: updatedClaims,
        documents: updatedDocs,
        events: [
          {
            id: `evt-${Date.now()}`,
            claim_id: claimId,
            event_type: "DOCS_COLLECTED",
            actor_label: "Simulated Retrieval Engine",
            message:
              "Consent recorded; simulated records retrieved from Hospital, Insurer, and Identity sources.",
            created_at: new Date().toISOString(),
          },
          ...prev.events,
        ],
      };
    });
  }, []);

  const uploadCustomDemoFile = useCallback(
    (claimId: string, fileName: string, notes?: string) => {
      const newDoc: ClaimDocument = {
        id: `${claimId}-custom-${Date.now()}`,
        claim_id: claimId,
        document_type: "Additional Supporting Upload",
        source_type: "User uploads",
        file_path: `/demo-uploads/${fileName}`,
        display_name: fileName,
        retrieval_status: "Uploaded",
        source_timestamp: "Just now (Local demo upload)",
        notes: notes || "Uploaded via Policyholder Portal demo UI",
        required: false,
        preview_content: `LOCAL DEMO FILE UPLOAD PREVIEW
------------------------------------------------------------
File Name: ${fileName}
Uploaded By: Policyholder (Demo Session)
Notes: ${notes || "Supporting receipt / prescription attached for insurer review."}
------------------------------------------------------------
Demonstration preview — file contents are simulated in browser memory.`,
      };

      setState((prev) => ({
        ...prev,
        documents: [...prev.documents, newDoc],
      }));
    },
    []
  );

  const submitClaimPacket = useCallback(
    async (claimId: string) => {
      setState((prev) => {
        const targetClaim = prev.claims.find((c) => c.id === claimId);
        if (!targetClaim) return prev;

        const submittedClaim: Claim = {
          ...targetClaim,
          status: "Submitted for review",
        };

        const { assessment, findings } = evaluateClaimWithRules(
          submittedClaim,
          prev.rules,
          prev.documents
        );

        const otherFindings = prev.findings.filter(
          (f) => f.claim_id !== claimId
        );
        const otherAssessments = prev.assessments.filter(
          (a) => a.claim_id !== claimId
        );

        return {
          ...prev,
          claims: prev.claims.map((c) =>
            c.id === claimId ? submittedClaim : c
          ),
          findings: [...otherFindings, ...findings],
          assessments: [...otherAssessments, assessment],
          events: [
            {
              id: `evt-${Date.now()}`,
              claim_id: claimId,
              event_type: "SUBMITTED",
              actor_label: submittedClaim.claimant_name,
              message: `Packet ${submittedClaim.claim_ref} submitted to Insurer Portal.`,
              created_at: new Date().toISOString(),
            },
            ...prev.events,
          ],
        };
      });
    },
    []
  );

  const updateRulesAndReevaluate = useCallback(
    async (newRules: InsurerRulesConfig) => {
      const updatedRules: InsurerRulesConfig = {
        ...newRules,
        updated_at: new Date().toISOString(),
      };

      setState((prev) => {
        const nextAssessments = [];
        const nextFindings = [];

        for (const claim of prev.claims) {
          const res = evaluateClaimWithRules(
            claim,
            updatedRules,
            prev.documents
          );
          nextAssessments.push(res.assessment);
          nextFindings.push(...res.findings);
        }

        return {
          ...prev,
          rules: updatedRules,
          assessments: nextAssessments,
          findings: nextFindings,
        };
      });
    },
    []
  );

  const markClaimReviewed = useCallback((claimId: string) => {
    setState((prev) => ({
      ...prev,
      claims: prev.claims.map((c) =>
        c.id === claimId ? { ...c, status: "Reviewed" } : c
      ),
      events: [
        {
          id: `evt-${Date.now()}`,
          claim_id: claimId,
          event_type: "HANDOFF_PREPARED",
          actor_label: "Claims Reviewer (Demo)",
          message:
            "Review packet prepared — insurer decision pending (no automated payout).",
          created_at: new Date().toISOString(),
        },
        ...prev.events,
      ],
    }));
  }, []);

  const resetDemoData = useCallback(async () => {
    const fresh = buildInitialDemoState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {}
  }, []);

  return (
    <DemoStoreContext.Provider
      value={{
        state,
        role,
        isHydrated,
        setRole,
        createClaim,
        completeSimulatedCollection,
        uploadCustomDemoFile,
        submitClaimPacket,
        updateRulesAndReevaluate,
        markClaimReviewed,
        resetDemoData,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) {
    throw new Error("useDemoStore must be used inside DemoStoreProvider");
  }
  return ctx;
}
