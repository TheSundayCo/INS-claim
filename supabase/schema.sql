-- Claim Ready MVP Schema (PostgreSQL / Supabase)

create extension if not exists "uuid-ossp";

create table if not exists claims (
  id uuid primary key default uuid_generate_v4(),
  claim_ref text unique not null,
  claimant_name text not null,
  policy_number text not null,
  insurer_name text not null,
  hospital_name text not null,
  admission_date date not null,
  discharge_date date not null,
  diagnosis_label text not null,
  claimed_amount numeric not null,
  room_rate_per_night numeric default 5000,
  medicine_claimed numeric default 12000,
  medicine_benchmark numeric default 11500,
  policy_tenure_days integer default 180,
  duplicate_invoice_flag boolean default false,
  patient_detail_mismatch boolean default false,
  status text not null default 'Draft',
  scenario_key text not null default 'A',
  consent_given boolean default false,
  created_at timestamptz default now()
);

create table if not exists documents (
  id uuid primary key default uuid_generate_v4(),
  claim_id uuid references claims(id) on delete cascade,
  document_type text not null,
  source_type text not null, -- 'Hospital' | 'Insurer' | 'Identity source' | 'User uploads'
  file_path text not null,
  display_name text not null,
  retrieval_status text not null default 'Awaiting consent',
  source_timestamp text,
  notes text,
  preview_content text
);

create table if not exists insurer_rules (
  id uuid primary key default uuid_generate_v4(),
  insurer_key text not null default 'default',
  rule_key text unique not null,
  label text not null,
  value_json jsonb not null,
  enabled boolean default true,
  updated_at timestamptz default now()
);

create table if not exists findings (
  id uuid primary key default uuid_generate_v4(),
  claim_id uuid references claims(id) on delete cascade,
  category text not null, -- 'Policy Eligibility & Limits' | 'Document Integrity & Billing'
  severity text not null, -- 'High' | 'Medium' | 'Low' | 'Pass'
  title text not null,
  explanation text not null,
  observed_value text not null,
  expected_value text not null,
  rule_key text not null,
  evidence_document_id uuid references documents(id) on delete set null
);

create table if not exists assessments (
  id uuid primary key default uuid_generate_v4(),
  claim_id uuid unique references claims(id) on delete cascade,
  illustrative_score integer not null,
  assessment_label text not null,
  summary text not null,
  generated_at timestamptz default now(),
  is_simulated boolean default true
);

create table if not exists claim_events (
  id uuid primary key default uuid_generate_v4(),
  claim_id uuid references claims(id) on delete cascade,
  event_type text not null,
  actor_label text not null,
  message text not null,
  created_at timestamptz default now()
);
