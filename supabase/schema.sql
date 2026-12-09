-- =============================================================================
-- Homeokriti SaaS Clinic Operations Engine — PostgreSQL & Supabase Schema
-- Author: Mohit Sharma
-- Date: 2026-12-07
-- =============================================================================
-- Run this script inside the Supabase SQL Editor to provision production tables,
-- unified zero-double-booking partial unique index (shared across In-Clinic &
-- Online Video), zero-fee UPI QR / UTR payment fields, medicine courier address
-- management with 6-digit Indian PIN code validation, reschedule tracking,
-- Row Level Security (RLS), and the lead practitioner seed for Dr. Kritika Sharma.
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Practitioners Registry (doctors)
-- -----------------------------------------------------------------------------
create table if not exists public.doctors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  qualification text not null,
  specialty text not null,
  consultation_fee_clinic integer default null check (
    consultation_fee_clinic is null or consultation_fee_clinic >= 0
  ),
  consultation_fee_online integer not null default 100 check (consultation_fee_online >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Seed Lead Practitioner: Dr. Kritika Sharma
insert into public.doctors (
  id,
  slug,
  name,
  qualification,
  specialty,
  consultation_fee_clinic,
  consultation_fee_online,
  is_active
)
values (
  '11111111-1111-4111-8111-111111111111',
  'dr-kritika-sharma',
  'Dr. Kritika Sharma',
  'BHMS — Panjab University, Chandigarh',
  'Classical Constitutional & Integrative Homoeopathy',
  null,
  100,
  true
)
on conflict (slug) do update
set
  name = excluded.name,
  qualification = excluded.qualification,
  specialty = excluded.specialty,
  consultation_fee_clinic = excluded.consultation_fee_clinic,
  consultation_fee_online = excluded.consultation_fee_online,
  is_active = excluded.is_active;

-- -----------------------------------------------------------------------------
-- 2. Clinic Appointments Ledger (appointments)
-- -----------------------------------------------------------------------------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  booking_reference text not null unique,
  doctor_id uuid not null references public.doctors(id) on delete restrict,
  patient_name text not null check (char_length(trim(patient_name)) >= 2),
  patient_phone text not null check (patient_phone ~ '^[0-9]{10}$'),
  alternate_phone text check (alternate_phone is null or alternate_phone ~ '^[0-9]{10}$'),
  patient_age integer check (patient_age is null or (patient_age >= 0 and patient_age <= 120)),
  patient_gender text check (
    patient_gender is null
    or patient_gender in ('female', 'male', 'other', 'prefer-not-to-say')
  ),
  consultation_mode text not null check (consultation_mode in ('in-clinic', 'online-video')),
  concern_slug text not null default 'general-constitutional',
  concern_name text not null default 'General Constitutional Evaluation',
  symptoms_notes text,
  appointment_date date not null,
  time_slot text not null,
  status text not null default 'confirmed' check (
    status in ('confirmed', 'completed', 'cancelled', 'rescheduled')
  ),
  consultation_fee integer default null check (
    consultation_fee is null or consultation_fee >= 0
  ),
  payment_mode text not null default 'pay-at-clinic' check (
    payment_mode in ('pay-at-clinic', 'upi-advance')
  ),
  payment_status text not null default 'pending' check (
    payment_status in ('pending', 'verification_pending', 'verified', 'waived')
  ),
  upi_transaction_ref text check (
    upi_transaction_ref is null or upi_transaction_ref ~ '^[0-9]{12}$'
  ),
  delivery_address text,
  delivery_landmark text,
  delivery_city text,
  delivery_state text,
  delivery_pincode text check (
    delivery_pincode is null or delivery_pincode ~ '^[1-9][0-9]{5}$'
  ),
  courier_charge_acknowledged boolean not null default false,
  estimated_courier_charge text,
  rescheduled_count integer not null default 0 check (rescheduled_count >= 0),
  meet_link text,
  calendar_event_id text,
  created_at timestamptz not null default now(),
  constraint appointments_online_delivery_check check (
    consultation_mode != 'online-video'
    or (
      delivery_address is not null
      and char_length(trim(delivery_address)) >= 5
      and delivery_city is not null
      and char_length(trim(delivery_city)) >= 2
      and delivery_state is not null
      and char_length(trim(delivery_state)) >= 2
      and delivery_pincode ~ '^[1-9][0-9]{5}$'
      and courier_charge_acknowledged = true
    )
  )
);

-- Guarantee unified zero double-booking across BOTH in-clinic and online-video
create unique index if not exists appointments_unique_active_slot_idx
  on public.appointments (doctor_id, appointment_date, time_slot)
  where status != 'cancelled';

create index if not exists appointments_doctor_date_idx
  on public.appointments (doctor_id, appointment_date);

create index if not exists appointments_created_at_idx
  on public.appointments (created_at desc);

-- -----------------------------------------------------------------------------
-- 3. Row Level Security (RLS) Policies & Privacy-Safe Slot Lookup RPC
-- -----------------------------------------------------------------------------
alter table public.doctors enable row level security;
alter table public.appointments enable row level security;

drop policy if exists "Public read active doctors" on public.doctors;
create policy "Public read active doctors"
  on public.doctors
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Service role full access on doctors" on public.doctors;
create policy "Service role full access on doctors"
  on public.doctors
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists "Service role full access on appointments" on public.appointments;
create policy "Service role full access on appointments"
  on public.appointments
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists "Anon insert confirmed appointments" on public.appointments;
create policy "Anon insert confirmed appointments"
  on public.appointments
  for insert
  to anon, authenticated
  with check (status = 'confirmed');

-- Returns only booked time_slot strings across ALL modes without exposing PII
create or replace function public.get_unavailable_slots(
  p_doctor_id uuid,
  p_date date
)
returns table (time_slot text)
language sql
security definer
set search_path = public
as $$
  select a.time_slot
  from public.appointments a
  where a.doctor_id = p_doctor_id
    and a.appointment_date = p_date
    and a.status != 'cancelled';
$$;

grant execute on function public.get_unavailable_slots(uuid, date) to anon, authenticated, service_role;

-- =============================================================================
-- 4. IDEMPOTENT ALTER TABLE MIGRATION BLOCK (Run Directly Without Dropping Data)
-- =============================================================================
-- Copy and run this section in the Supabase SQL Editor to upgrade existing
-- `public.doctors` and `public.appointments` tables cleanly without dropping rows.
-- =============================================================================

alter table public.doctors
  drop constraint if exists doctors_consultation_fee_clinic_check,
  alter column consultation_fee_clinic drop not null,
  alter column consultation_fee_clinic set default null,
  alter column consultation_fee_online set default 100,
  add constraint doctors_consultation_fee_clinic_check
    check (consultation_fee_clinic is null or consultation_fee_clinic >= 0);

update public.doctors
set
  consultation_fee_clinic = null,
  consultation_fee_online = 100
where slug = 'dr-kritika-sharma';

alter table public.appointments
  add column if not exists payment_mode text not null default 'pay-at-clinic',
  add column if not exists payment_status text not null default 'pending',
  add column if not exists consultation_fee integer default null,
  add column if not exists upi_transaction_ref text,
  add column if not exists alternate_phone text,
  add column if not exists delivery_address text,
  add column if not exists delivery_landmark text,
  add column if not exists delivery_city text,
  add column if not exists delivery_state text,
  add column if not exists delivery_pincode text,
  add column if not exists courier_charge_acknowledged boolean not null default false,
  add column if not exists estimated_courier_charge text,
  add column if not exists rescheduled_count integer not null default 0;

alter table public.appointments
  alter column consultation_fee drop not null,
  alter column consultation_fee set default null;

do $$
begin
  -- Backfill from earlier schema (`payment_method`, `utr_number`, `'unpaid'`) if present
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'appointments'
      and column_name = 'payment_method'
  ) then
    update public.appointments
    set payment_mode = case
      when payment_method in ('upi-qr', 'international-whatsapp') then 'upi-advance'
      else 'pay-at-clinic'
    end
    where payment_mode = 'pay-at-clinic'
      and payment_method in ('upi-qr', 'international-whatsapp');
  end if;

  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'appointments'
      and column_name = 'utr_number'
  ) then
    update public.appointments
    set upi_transaction_ref = utr_number
    where upi_transaction_ref is null
      and utr_number ~ '^[0-9]{12}$';
  end if;

  update public.appointments
  set payment_status = 'pending'
  where payment_status = 'unpaid';
end
$$;

alter table public.appointments
  drop constraint if exists appointments_payment_status_check,
  drop constraint if exists appointments_payment_mode_check,
  drop constraint if exists appointments_consultation_fee_check,
  drop constraint if exists appointments_upi_transaction_ref_check,
  drop constraint if exists appointments_alternate_phone_check,
  drop constraint if exists appointments_delivery_pincode_check,
  drop constraint if exists appointments_rescheduled_count_check,
  drop constraint if exists appointments_online_delivery_check;

alter table public.appointments
  alter column payment_status set default 'pending',
  add constraint appointments_payment_mode_check
    check (payment_mode in ('pay-at-clinic', 'upi-advance')),
  add constraint appointments_payment_status_check
    check (payment_status in ('pending', 'verification_pending', 'verified', 'waived')),
  add constraint appointments_consultation_fee_check
    check (consultation_fee is null or consultation_fee >= 0),
  add constraint appointments_upi_transaction_ref_check
    check (upi_transaction_ref is null or upi_transaction_ref ~ '^[0-9]{12}$'),
  add constraint appointments_alternate_phone_check
    check (alternate_phone is null or alternate_phone ~ '^[0-9]{10}$'),
  add constraint appointments_delivery_pincode_check
    check (delivery_pincode is null or delivery_pincode ~ '^[1-9][0-9]{5}$'),
  add constraint appointments_rescheduled_count_check
    check (rescheduled_count >= 0),
  add constraint appointments_online_delivery_check
    check (
      consultation_mode != 'online-video'
      or (
        delivery_address is not null
        and char_length(trim(delivery_address)) >= 5
        and delivery_city is not null
        and char_length(trim(delivery_city)) >= 2
        and delivery_state is not null
        and char_length(trim(delivery_state)) >= 2
        and delivery_pincode ~ '^[1-9][0-9]{5}$'
        and courier_charge_acknowledged = true
      )
    ) not valid;

-- Ensure unified slot pool index remains enforced across both modes
create unique index if not exists appointments_unique_active_slot_idx
  on public.appointments (doctor_id, appointment_date, time_slot)
  where status != 'cancelled';

-- Estimated 500g medicine courier charge band (added 2026-12-09)
alter table public.appointments
  add column if not exists estimated_courier_charge text;
