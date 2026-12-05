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
values ('pay_flow', '{"bkash":"01978376462","nagad":"01978376462","whatsapp":"01978376462","fb_group":"https://www.facebook.com/groups/uddoktagraphic"}')
on conflict (key) do nothing;

-- ৫. প্রাইভেট Facebook গ্রুপে জয়েন ট্র্যাকিং
alter table public.members add column if not exists fb_joined boolean default false;
alter table public.members add column if not exists fb_joined_at timestamptz;

-- ৬. Gmail ডট-ইনসেন্সিটিভ ম্যাচিং (check_member_auth)
create or replace function public.check_member_auth(p_phone text)
returns json
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_raw text;
  v_phone text;
  v_canon text;
  v_rec record;
begin
  v_raw := lower(trim(coalesce(p_phone, '')));
  if v_raw ~* '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$' then
    v_phone := v_raw;
    if split_part(v_raw, '@', 2) in ('gmail.com', 'googlemail.com') then
      v_canon := replace(split_part(split_part(v_raw, '@', 1), '+', 1), '.', '') || '@gmail.com';
    end if;
  else
    v_phone := regexp_replace(v_raw, '[^0-9]', '', 'g');
    if length(v_phone) = 13 and left(v_phone, 2) = '88' then v_phone := substring(v_phone from 3); end if;
  end if;

  select phone, verified, (password_hash is not null and password_hash <> '') as has_password, coalesce(brand_unlocked, false) as brand_unlocked, last_seen
  into v_rec
  from public.members
  where phone = v_phone
     or lower(coalesce(email, '')) = v_phone
     or (v_canon is not null and (
          (split_part(lower(phone), '@', 2) in ('gmail.com', 'googlemail.com') and replace(split_part(split_part(lower(phone), '@', 1), '+', 1), '.', '') || '@gmail.com' = v_canon)
          or (split_part(lower(coalesce(email, '')), '@', 2) in ('gmail.com', 'googlemail.com') and replace(split_part(split_part(lower(coalesce(email, '')), '@', 1), '+', 1), '.', '') || '@gmail.com' = v_canon)
        ))
  order by (case when status in ('paid', 'পেইড') then 1 else 0 end) desc, last_seen desc nulls last
  limit 1;

  if not found then
    return json_build_object('exists', false, 'verified', false, 'has_password', false, 'brand_unlocked', false, 'last_seen', null);
  else
    return json_build_object('exists', true, 'verified', coalesce(v_rec.verified, false), 'has_password', v_rec.has_password, 'brand_unlocked', v_rec.brand_unlocked, 'last_seen', v_rec.last_seen);
  end if;
end;
$$;
