-- Run this SQL in your Supabase SQL Editor to create the appointments table.

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  mobile_number text not null,
  service_category text not null,
  service_name text not null,
  service_price text not null,
  appointment_date date not null,
  appointment_time text not null,
  additional_message text,
  booking_status text not null default 'Pending',
  created_at timestamptz not null default now()
);

-- Index to help prevent duplicate pending bookings for the same mobile/date/time/service
create index if not exists appointments_duplicate_check_idx
  on public.appointments (mobile_number, appointment_date, appointment_time, service_name);

-- Enable Row Level Security so public clients cannot read or tamper with bookings
alter table public.appointments enable row level security;

-- Contact messages table for /contact form submissions
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  mobile_number text not null,
  subject text not null,
  message text not null,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_duplicate_check_idx
  on public.contact_messages (mobile_number, subject, message);

alter table public.contact_messages enable row level security;

-- Inserts are performed exclusively server-side via app/api/appointments/route.js
-- and app/api/contact/route.js using SUPABASE_SERVICE_ROLE_KEY.
