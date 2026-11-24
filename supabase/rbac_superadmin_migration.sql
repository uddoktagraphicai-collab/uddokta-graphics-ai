-- ==============================================================================
-- উদ্যোক্তা গ্রাফিক্স AI - রোল-বেসড অ্যাক্সেস কন্ট্রোল (RBAC: Super Admin & Admin)
-- এই স্ক্রিপ্টটি Supabase SQL Editor-এ রান করলে ডেটাবেস ফাংশনগুলোতে সরাসরি সুপার অ্যাডমিন চেক যুক্ত হবে।
-- ==============================================================================

-- ১. ড্যাশবোর্ড পরিসংখ্যান (সাধারণ অ্যাডমিনের জন্য আয় ও ব্যালেন্স শূন্য রেখে মেম্বার ও ব্যবহারের হিসাব দেখাবে)
create or replace function public.get_admin_dashboard_stats(p_tok text)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_today date;
  v_today_rev numeric := 0;
  v_today_sales int := 0;
  v_today_new_members int := 0;
  v_eps_total_rev numeric := 0;
  v_manual_total_rev numeric := 0;
  v_eps_withdrawn numeric := 0;
  v_total_withdrawn numeric := 0;
  v_expiring jsonb;
begin
  if not public.is_valid_admin_token(p_tok) then
    return jsonb_build_object('ok', false, 'auth', false, 'err', 'অ্যাডমিন সেশন বৈধ নয়');
  end if;

  v_today := (now() at time zone 'Asia/Dhaka')::date;

  -- শুধুমাত্র সুপার অ্যাডমিন হলে আয় ও ব্যালেন্স হিসাব হবে
  if (p_tok like 'sup_%') then
    select coalesce(sum(amount), 0), count(*)
    into v_today_rev, v_today_sales
    from public.payments
    where status in ('success', 'সফল', 'paid', 'পেইড')
      and (coalesce(done_at, created_at) at time zone 'Asia/Dhaka')::date = v_today;

    select
      coalesce(sum(case when not (coalesce(by, '') = 'admin' or coalesce(trx, '') like 'MANUAL-%' or coalesce(method, '') like '%ম্যানু%' or coalesce(method, '') like '%উপহার%') then amount else 0 end), 0),
      coalesce(sum(case when (coalesce(by, '') = 'admin' or coalesce(trx, '') like 'MANUAL-%' or coalesce(method, '') like '%ম্যানু%' or coalesce(method, '') like '%উপহার%') then amount else 0 end), 0)
    into v_eps_total_rev, v_manual_total_rev
    from public.payments
    where status in ('success', 'সফল', 'paid', 'পেইড');

    select
      coalesce(sum(case when upper(coalesce(source, 'EPS')) = 'EPS' then amount else 0 end), 0),
      coalesce(sum(amount), 0)
    into v_eps_withdrawn, v_total_withdrawn
    from public.withdrawals;
  end if;

  select count(*) into v_today_new_members from public.members where joined = v_today;

  select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
  into v_expiring
  from (
    select phone, brand, biz, expiry, (expiry - v_today) as days_left
    from public.members
    where status in ('paid', 'পেইড')
      and expiry is not null
      and expiry >= v_today
      and expiry <= (v_today + interval '15 days')::date
    order by expiry asc
    limit 15
  ) t;

  return jsonb_build_object(
    'ok', true,
    'today_rev', v_today_rev,
    'today_sales', v_today_sales,
    'today_new_members', v_today_new_members,
    'eps_total_rev', v_eps_total_rev,
    'manual_total_rev', v_manual_total_rev,
    'eps_withdrawn', v_eps_withdrawn,
    'eps_available_balance', (v_eps_total_rev - v_eps_withdrawn),
    'total_withdrawn', v_total_withdrawn,
    'net_available_balance', ((v_eps_total_rev + v_manual_total_rev) - v_total_withdrawn),
    'expiring_members', v_expiring
  );
end;
$$;

-- ২. উইথড্র হিস্ট্রি ও ব্যালেন্স (শুধুমাত্র সুপার অ্যাডমিনের জন্য)
create or replace function public.admin_get_withdrawals(p_tok text)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_list jsonb;
  v_eps_rev numeric := 0;
  v_manual_rev numeric := 0;
  v_eps_wd numeric := 0;
  v_manual_wd numeric := 0;
begin
  if not public.is_valid_admin_token(p_tok) or not (p_tok like 'sup_%') then
    return jsonb_build_object('ok', false, 'auth', false, 'err', 'এই সেকশনটি শুধুমাত্র সুপার অ্যাডমিনের জন্য সংরক্ষিত');
  end if;

  select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
  into v_list
  from (
    select id, created_at, withdrawn_date, amount, source, method, reference, note
    from public.withdrawals
    order by withdrawn_date desc, created_at desc
    limit 300
  ) t;

  select
    coalesce(sum(case when not (coalesce(by, '') = 'admin' or coalesce(trx, '') like 'MANUAL-%' or coalesce(method, '') like '%ম্যানু%' or coalesce(method, '') like '%উপহার%') then amount else 0 end), 0),
    coalesce(sum(case when (coalesce(by, '') = 'admin' or coalesce(trx, '') like 'MANUAL-%' or coalesce(method, '') like '%ম্যানু%' or coalesce(method, '') like '%উপহার%') then amount else 0 end), 0)
  into v_eps_rev, v_manual_rev
  from public.payments
  where status in ('success', 'সফল', 'paid', 'পেইড');

  select
    coalesce(sum(case when upper(coalesce(source, 'EPS')) = 'EPS' then amount else 0 end), 0),
    coalesce(sum(case when upper(coalesce(source, 'EPS')) <> 'EPS' then amount else 0 end), 0)
  into v_eps_wd, v_manual_wd
  from public.withdrawals;

  return jsonb_build_object(
    'ok', true,
    'list', v_list,
    'summary', jsonb_build_object(
      'eps_rev', v_eps_rev,
      'manual_rev', v_manual_rev,
      'eps_withdrawn', v_eps_wd,
      'manual_withdrawn', v_manual_wd,
      'total_withdrawn', (v_eps_wd + v_manual_wd),
      'eps_balance', (v_eps_rev - v_eps_wd),
      'total_rev', (v_eps_rev + v_manual_rev),
      'total_balance', ((v_eps_rev + v_manual_rev) - (v_eps_wd + v_manual_wd))
    )
  );
end;
$$;

-- ৩. উইথড্র রেকর্ড যোগ (শুধুমাত্র সুপার অ্যাডমিন)
create or replace function public.admin_add_withdrawal(p_tok text, p_amount numeric, p_source text default 'EPS', p_method text default 'ব্যাংক ট্রান্সফার', p_reference text default '', p_note text default '', p_date text default null)
returns jsonb language plpgsql security definer as $$
declare v_id text; v_dt date; v_src text;
begin
  if not public.is_valid_admin_token(p_tok) or not (p_tok like 'sup_%') then return jsonb_build_object('ok', false, 'auth', false, 'err', 'এই অ্যাকশনটির জন্য সুপার অ্যাডমিন অনুমতি প্রয়োজন'); end if;
  if p_amount is null or p_amount <= 0 then return jsonb_build_object('ok', false, 'err', 'সঠিক টাকার পরিমাণ দিন'); end if;
  v_id := 'wd' || extract(epoch from now())::bigint::text || floor(random() * 900 + 100)::int::text;
  v_dt := coalesce(nullif(trim(p_date), '')::date, (now() at time zone 'Asia/Dhaka')::date);
  v_src := coalesce(nullif(trim(p_source), ''), 'EPS');
  insert into public.withdrawals (id, withdrawn_date, amount, source, method, reference, note) values (v_id, v_dt, p_amount, v_src, coalesce(nullif(trim(p_method), ''), 'ব্যাংক ট্রান্সফার'), coalesce(trim(p_reference), ''), coalesce(trim(p_note), ''));
  insert into public.log (who, action, detail, at) values ('admin', 'উইথড্র রেকর্ড যোগ', format('উৎস: %s · টাকা: ৳%s · মাধ্যম: %s · রেফ: %s', v_src, p_amount, coalesce(p_method, ''), coalesce(p_reference, '')), now());
  return jsonb_build_object('ok', true, 'id', v_id);
end; $$;

-- ৪. উইথড্র রেকর্ড ডিলিট (শুধুমাত্র সুপার অ্যাডমিন)
create or replace function public.admin_delete_withdrawal(p_tok text, p_id text)
returns jsonb language plpgsql security definer as $$
declare v_row record;
begin
  if not public.is_valid_admin_token(p_tok) or not (p_tok like 'sup_%') then return jsonb_build_object('ok', false, 'auth', false, 'err', 'এই অ্যাকশনটির জন্য সুপার অ্যাডমিন অনুমতি প্রয়োজন'); end if;
  select * into v_row from public.withdrawals where id = p_id;
  if not found then return jsonb_build_object('ok', false, 'err', 'উইথড্র রেকর্ড পাওয়া যায়নি'); end if;
  delete from public.withdrawals where id = p_id;
  insert into public.log (who, action, detail, at) values ('admin', 'উইথড্র রেকর্ড মুছে ফেলা হয়েছে', format('আইডি: %s · টাকা: ৳%s · উৎস: %s', v_row.id, v_row.amount, v_row.source), now());
  return jsonb_build_object('ok', true);
end; $$;

-- ৫. টেস্ট ডেটা ফ্রেশ রিসেট (শুধুমাত্র সুপার অ্যাডমিন)
create or replace function public.admin_reset_test_data(p_tok text)
returns jsonb language plpgsql security definer as $$
declare v_del_pays int := 0; v_del_mems int := 0; v_del_otps int := 0; v_del_wds int := 0; v_del_hist int := 0; v_del_sms int := 0;
begin
  if not public.is_valid_admin_token(p_tok) or not (p_tok like 'sup_%') then return jsonb_build_object('ok', false, 'auth', false, 'err', 'এই অ্যাকশনটির জন্য সুপার অ্যাডমিন অনুমতি প্রয়োজন'); end if;
  with p as (delete from public.payments where id is not null returning 1) select count(*) into v_del_pays from p;
  with w as (delete from public.withdrawals where id is not null returning 1) select count(*) into v_del_wds from w;
  with h as (delete from public.design_history where id is not null returning 1) select count(*) into v_del_hist from h;
  with sl as (delete from public.sms_logs where id is not null returning 1) select count(*) into v_del_sms from sl;
  delete from public.member_sessions where token is not null;
  delete from public.otp_verified_tokens where token is not null;
  with m as (delete from public.members where phone is not null returning 1) select count(*) into v_del_mems from m;
  with o as (delete from public.otp_codes where phone is not null returning 1) select count(*) into v_del_otps from o;
  update public.styles set used = 0 where id is not null;
  delete from public.log where id is not null;
  insert into public.log (who, action, detail, at) values ('admin', 'সিস্টেম ফ্রেশ রিসেট', 'সব টেস্ট মেম্বার, পেমেন্ট, উইথড্র, ডিজাইন হিস্ট্রি ও SMS লগ মুছে প্রোডাকশনের জন্য ফ্রেশ করা হয়েছে।', now());
  return jsonb_build_object('ok', true, 'message', 'সব টেস্ট ডেটা সফলভাবে মুছে সিস্টেম ফ্রেশ করা হয়েছে', 'deleted_payments', v_del_pays, 'deleted_withdrawals', v_del_wds, 'deleted_members', v_del_mems, 'deleted_otps', v_del_otps, 'deleted_history', v_del_hist, 'deleted_sms_logs', v_del_sms);
end; $$;
