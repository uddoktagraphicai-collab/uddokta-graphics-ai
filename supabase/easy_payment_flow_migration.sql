-- =====================================================================
--  সহজ পেমেন্ট ফ্লো মাইগ্রেশন (আগে পেমেন্ট, পরে লগইন)
--  Supabase SQL Editor-এ একবার রান করুন। বারবার রান করলেও সমস্যা নেই।
-- =====================================================================

-- ১. ম্যানুয়াল সেন্ড মানি: প্রেরকের নম্বর ও ইউজারের দেওয়া TrxID আলাদা কলামে
--    (EPS-এর trx কলামে unique index আছে, তাই ইউজারের TrxID সেখানে রাখা হয় না)
alter table public.payments add column if not exists sender text;
alter table public.payments add column if not exists user_trx text;

-- ২. অটো-লগইন: যে ব্রাউজার থেকে EPS পেমেন্ট শুরু হয়েছে, শুধু সেই ব্রাউজারই
--    পেমেন্ট সফল হলে সেশন পাবে (claim token-এর SHA-256 হ্যাশ এখানে থাকে)
alter table public.payments add column if not exists claim_hash text;
alter table public.payments add column if not exists claimed_at timestamptz;

create index if not exists idx_payments_user_trx
  on public.payments (lower(user_trx))
  where user_trx is not null and user_trx <> '';

-- ৩. Gmail ইউজারদের EPS পেমেন্টে customerPhone হিসেবে যাবে এই ডিফল্ট নম্বর
insert into public.settings (key, value)
values ('eps_default_phone', '01978376462')
on conflict (key) do nothing;

-- ৪. পেমেন্ট ফ্লোর ভিডিও, স্টেপ, সেন্ড মানি নম্বর ইত্যাদি (JSON, অ্যাডমিন > পেমেন্ট ফ্লো থেকে বদলানো যাবে)
insert into public.settings (key, value)
values ('pay_flow', '{"bkash":"01978376462","nagad":"01978376462","whatsapp":"01978376462"}')
on conflict (key) do nothing;

-- ৫. প্রাইভেট Facebook গ্রুপে জয়েন ট্র্যাকিং
alter table public.members add column if not exists fb_joined boolean default false;
alter table public.members add column if not exists fb_joined_at timestamptz;
