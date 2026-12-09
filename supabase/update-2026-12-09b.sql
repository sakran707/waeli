-- Registration forms backend for Supabase.
-- Run this whole file once in Supabase → SQL Editor. Safe to run again.
--
-- Everything goes through one function, public.api(p jsonb), called at
-- POST /rest/v1/rpc/api. Tables are closed to the public key (RLS on, no
-- policies); the function checks the admin key for admin actions.

create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;

-- ---------- tables ----------

create table if not exists public.forms (
  slug        text primary key check (slug ~ '^[A-Za-z0-9][A-Za-z0-9-]{1,59}$'),
  title       text not null,
  subtitle    text not null default '',
  deadline    date,
  status      text not null default 'auto' check (status in ('auto', 'open', 'closed')),
  when_text   text not null default '',
  where_text  text not null default '',
  details     text not null default '',
  code_prefix text not null default 'REG',
  capacity    int  not null default 0 check (capacity >= 0),
  next_seq    int  not null default 1,
  deleted_at  timestamptz,
  created_at  timestamptz not null default now()
);

create table if not exists public.registrations (
  id          bigint generated always as identity primary key,
  form_slug   text not null references public.forms (slug),
  seq         int  not null,
  code        text not null unique,
  name        text not null,
  work        text not null,
  phone       text not null,
  email       text not null,
  checked_in  timestamptz,
  created_at  timestamptz not null default now(),
  unique (form_slug, phone),
  unique (form_slug, seq)
);

create table if not exists public.settings (
  key   text primary key,
  value text not null default ''
);

create table if not exists public.admin_secret (
  id       int primary key default 1 check (id = 1),
  key_hash text not null
);

-- Participation certificate settings (added later; safe to re-run).
alter table public.forms add column if not exists cert_open boolean not null default true;
-- Certificates are on from the start: anyone whose attendance is recorded gets theirs.
alter table public.forms alter column cert_open set default true;
alter table public.forms add column if not exists cert_title text not null default 'شهادة مشاركة';
alter table public.forms add column if not exists cert_intro text not null default 'تمنح مؤسسة الوائلي الفكرية هذه الشهادة إلى';
alter table public.forms add column if not exists cert_body text not null default E'تقديراً لحضوركم ومشاركتكم الفاعلة في الندوة الموسومة\n«{العنوان}»';
alter table public.forms alter column cert_body set default E'تقديراً لحضوركم ومشاركتكم الفاعلة في الندوة الموسومة\n«{العنوان}»';
alter table public.forms add column if not exists cert_occasion text not null default '';
alter table public.forms add column if not exists cert_closing text not null default 'مع خالص التقدير والاعتزاز، متمنين لكم دوام التوفيق والنجاح.';
alter table public.forms add column if not exists cert_signer_name text not null default '';
alter table public.forms alter column cert_signer_name set default 'الدكتور وائل الطائي';
alter table public.forms add column if not exists cert_signer_title text not null default 'رئيس مؤسسة الوائلي الفكرية';
-- Event start (for the date card and countdown) and map link (added later).
alter table public.forms add column if not exists starts_at timestamptz;
alter table public.forms add column if not exists map_url text not null default '';
-- Postponement: flag plus the original start, shown on the public pages (added later).
alter table public.forms add column if not exists postponed boolean not null default false;
alter table public.forms add column if not exists postponed_from timestamptz;
-- Code inside the attendance QR posted at the venue (self check-in); the admin can change it.
alter table public.forms add column if not exists self_token text;
update public.forms set self_token = substr(replace(gen_random_uuid()::text, '-', ''), 1, 12) where self_token is null;
alter table public.forms alter column self_token set default substr(replace(gen_random_uuid()::text, '-', ''), 1, 12);
-- Secret per registration, printed as a QR on the certificate to prove it is genuine.
alter table public.registrations add column if not exists verify_token uuid not null default gen_random_uuid();
create unique index if not exists registrations_verify_token on public.registrations (verify_token);

alter table public.forms         enable row level security;
alter table public.registrations enable row level security;
alter table public.settings      enable row level security;
alter table public.admin_secret  enable row level security;
revoke all on public.forms, public.registrations, public.settings, public.admin_secret from anon, authenticated;

-- ---------- helpers (private schema: not reachable from the API) ----------

create or replace function private.digits(v text) returns text
language sql immutable as $$
  select translate(coalesce(v, ''), '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789')
$$;

create or replace function private.clean(v text, maxlen int) returns text
language sql immutable as $$
  select regexp_replace(left(btrim(coalesce(v, '')), maxlen), '^[=+@\t\r-]+', '')
$$;

create or replace function private.norm_phone(v text) returns text
language plpgsql immutable as $$
declare s text := regexp_replace(private.digits(v), '[^0-9+]', '', 'g');
begin
  if left(s, 1) = '+' then s := '+' || replace(substr(s, 2), '+', '');
  else s := replace(s, '+', ''); end if;
  return left(s, 20);
end $$;

create or replace function private.today() returns date
language sql stable as $$ select (now() at time zone 'Asia/Baghdad')::date $$;

create or replace function private.fmt(ts timestamptz) returns text
language sql stable as $$ select coalesce(to_char(ts at time zone 'Asia/Baghdad', 'YYYY-MM-DD HH24:MI'), '') $$;

create or replace function private.is_open(f public.forms) returns boolean
language sql stable as $$
  select f.status = 'open' or (f.status <> 'closed' and (f.deadline is null or private.today() <= f.deadline))
$$;

create or replace function private.reg_count(slug text) returns int
language sql stable as $$ select count(*)::int from public.registrations where form_slug = slug $$;

-- Registrations in sequence order with rank and reserve flag.
create or replace function private.regs(f public.forms) returns jsonb
language sql stable as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'time', private.fmt(r.created_at), 'code', r.code, 'name', r.name, 'work', r.work,
      'phone', r.phone, 'email', r.email, 'checkedIn', private.fmt(r.checked_in),
      'seq', r.seq, 'rank', r.rk, 'reserve', f.capacity > 0 and r.rk > f.capacity
    ) order by r.seq), '[]'::jsonb)
  from (select x.*, row_number() over (order by x.seq) as rk
        from public.registrations x where x.form_slug = f.slug) r
$$;

create or replace function private.reg(f public.forms, c text) returns jsonb
language sql stable as $$
  select e from jsonb_array_elements(private.regs(f)) e where e->>'code' = c
$$;

create or replace function private.form_json(f public.forms, admin boolean) returns jsonb
language plpgsql stable as $$
declare
  n int := private.reg_count(f.slug);
  j jsonb := jsonb_build_object(
    'slug', f.slug, 'title', f.title, 'subtitle', f.subtitle,
    'deadline', coalesce(to_char(f.deadline, 'YYYY-MM-DD'), ''),
    'when', f.when_text, 'where', f.where_text, 'details', f.details,
    'open', private.is_open(f), 'full', f.capacity > 0 and n >= f.capacity,
    'startsAt', coalesce(to_char(f.starts_at at time zone 'Asia/Baghdad', 'YYYY-MM-DD"T"HH24:MI') || '+03:00', ''),
    'mapUrl', f.map_url,
    'postponed', f.postponed,
    'postponedFrom', coalesce(to_char(f.postponed_from at time zone 'Asia/Baghdad', 'YYYY-MM-DD"T"HH24:MI') || '+03:00', ''));
begin
  if admin then
    j := j || jsonb_build_object(
      'status', f.status, 'codePrefix', f.code_prefix, 'capacity', f.capacity,
      'certOpen', f.cert_open, 'certTitle', f.cert_title, 'certIntro', f.cert_intro, 'certBody', f.cert_body,
      'certSignerName', f.cert_signer_name, 'certSignerTitle', f.cert_signer_title,
      'certOccasion', f.cert_occasion, 'certClosing', f.cert_closing,
      'selfToken', f.self_token,
      'registered', n,
      'attended', (select count(*) from public.registrations where form_slug = f.slug and checked_in is not null),
      'reserve', greatest(0, case when f.capacity > 0 then n - f.capacity else 0 end));
  end if;
  return j;
end $$;

create or replace function private.cert_json(f public.forms) returns jsonb
language sql stable as $$
  select jsonb_build_object(
    'title', f.cert_title, 'intro', f.cert_intro,
    'body', replace(f.cert_body, '{العنوان}', regexp_replace(f.title, '\s*\n\s*', ' ', 'g')),
    'signerName', f.cert_signer_name, 'signerTitle', f.cert_signer_title,
    'occasion', f.cert_occasion, 'closing', f.cert_closing,
    'startsAt', coalesce(to_char(f.starts_at at time zone 'Asia/Baghdad', 'YYYY-MM-DD"T"HH24:MI') || '+03:00', ''),
    'where', f.where_text)
$$;

create or replace function private.settings_json() returns jsonb
language sql stable as $$
  select jsonb_build_object(
    'org_ar', coalesce((select value from public.settings where key = 'org_ar'), ''),
    'org_en', coalesce((select value from public.settings where key = 'org_en'), ''),
    'logo_url', coalesce((select value from public.settings where key = 'logo_url'), ''),
    'home_url', coalesce((select value from public.settings where key = 'home_url'), ''))
$$;

create or replace function private.is_admin(k text) returns boolean
language sql stable as $$
  select coalesce(k, '') <> '' and exists (
    select 1 from public.admin_secret s where s.key_hash = extensions.crypt(k, s.key_hash))
$$;

-- Adds a person (or returns the existing one with the same phone). Caller holds the form row lock.
create or replace function private.add_reg(f public.forms, p jsonb) returns jsonb
language plpgsql as $$
declare
  v_name  text := private.clean(p->>'name', 120);
  v_work  text := private.clean(p->>'work', 160);
  v_email text := private.clean(p->>'email', 160);
  v_phone text := private.norm_phone(p->>'phone');
  v_code  text;
  v_seq   int;
  v_n     int;
  hit     jsonb;
begin
  if v_name = '' or v_work = '' or (v_email <> '' and v_email !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$')
     or length(regexp_replace(v_phone, '\D', '', 'g')) < 7 then
    return jsonb_build_object('ok', false, 'error', 'missing');
  end if;

  select e into hit from jsonb_array_elements(private.regs(f)) e where e->>'phone' = v_phone;
  if hit is not null then
    return jsonb_build_object('ok', true, 'duplicate', true, 'code', hit->>'code', 'name', hit->>'name',
                              'work', hit->>'work', 'seq', (hit->>'seq')::int, 'reserve', (hit->>'reserve')::boolean);
  end if;

  v_n := private.reg_count(f.slug);
  v_seq := f.next_seq;
  loop
    v_code := f.code_prefix || '-' || to_char(now() at time zone 'Asia/Baghdad', 'YYYY') || '-'
              || (10000 + floor(random() * 90000))::int;
    exit when not exists (select 1 from public.registrations where code = v_code);
  end loop;

  insert into public.registrations (form_slug, seq, code, name, work, phone, email)
  values (f.slug, v_seq, v_code, v_name, v_work, v_phone, v_email);
  update public.forms set next_seq = v_seq + 1 where slug = f.slug;

  return jsonb_build_object('ok', true, 'code', v_code, 'name', v_name, 'work', v_work,
                            'seq', v_seq, 'reserve', f.capacity > 0 and v_n >= f.capacity);
end $$;

-- ---------- the API ----------

create or replace function public.api(p jsonb) returns jsonb
language plpgsql security definer
set search_path = public, private, extensions
as $$
declare
  action text := coalesce(p->>'action', '');
  f      public.forms;
  v_code text := upper(btrim(coalesce(p->>'code', '')));
  r      public.registrations;
  ff     jsonb;
  v_slug text;
  v_cap  int;
  v_dl   text;
  k      text;
  v      text;
  v_name text; v_work text; v_email text; v_phone text;
begin
  -- Public
  if action = 'site' then
    return jsonb_build_object('ok', true, 'settings', private.settings_json(),
      'forms', coalesce((select jsonb_agg(private.form_json(x, false) order by x.created_at)
                         from public.forms x where x.deleted_at is null), '[]'::jsonb));
  end if;

  if action = 'count' then
    select * into f from public.forms where slug = p->>'form' and deleted_at is null;
    if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;
    return jsonb_build_object('ok', true, 'count', private.reg_count(f.slug));
  end if;

  if action = 'register' then
    if coalesce(p->>'website', '') <> '' then return jsonb_build_object('ok', true); end if; -- honeypot
    select * into f from public.forms where slug = p->>'form' and deleted_at is null for update;
    if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;
    if not private.is_open(f) then return jsonb_build_object('ok', false, 'error', 'closed'); end if;
    return private.add_reg(f, p);
  end if;

  if action = 'cert' then
    if coalesce(p->>'preview', '') <> '' then -- admin preview with a sample name
      if not private.is_admin(p->>'key') then perform pg_sleep(0.3); return jsonb_build_object('ok', false, 'error', 'bad_key'); end if;
      select * into f from public.forms where slug = p->>'preview' and deleted_at is null;
      if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;
      return jsonb_build_object('ok', true, 'name', 'الاسم الثلاثي', 'code', f.code_prefix || '-0000-00000', 'verify', 'preview', 'cert', private.cert_json(f));
    end if;
    select * into r from public.registrations where code = v_code and phone = private.norm_phone(p->>'phone');
    if not found then
      perform pg_sleep(0.5); -- slows down guessing
      return jsonb_build_object('ok', false, 'error', 'not_found');
    end if;
    select * into f from public.forms where slug = r.form_slug and deleted_at is null;
    if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;
    if not f.cert_open then return jsonb_build_object('ok', false, 'error', 'not_open'); end if;
    if r.checked_in is null then return jsonb_build_object('ok', false, 'error', 'not_attended'); end if;
    return jsonb_build_object('ok', true, 'name', r.name, 'code', r.code, 'verify', r.verify_token, 'cert', private.cert_json(f));
  end if;

  if action = 'self' then
    -- Self check-in from the QR at the venue: right code in the QR, during the event, own card code + phone.
    select * into f from public.forms where slug = p->>'form' and deleted_at is null;
    if not found or f.self_token is null or f.self_token <> btrim(coalesce(p->>'t', '')) then
      perform pg_sleep(0.3);
      return jsonb_build_object('ok', false, 'error', 'bad_token');
    end if;
    if f.starts_at is null then return jsonb_build_object('ok', false, 'error', 'no_time'); end if;
    if now() < f.starts_at - interval '1 hour' then
      return jsonb_build_object('ok', false, 'error', 'early',
        'opensAt', to_char((f.starts_at - interval '1 hour') at time zone 'Asia/Baghdad', 'YYYY-MM-DD"T"HH24:MI') || '+03:00');
    end if;
    if now() > f.starts_at + interval '3 hours' then return jsonb_build_object('ok', false, 'error', 'ended'); end if;
    select * into r from public.registrations
    where form_slug = f.slug and code = v_code and phone = private.norm_phone(p->>'phone');
    if not found then
      perform pg_sleep(0.5); -- slows down guessing
      return jsonb_build_object('ok', false, 'error', 'not_found');
    end if;
    if r.checked_in is not null then
      return jsonb_build_object('ok', true, 'already', true, 'name', r.name, 'code', r.code,
        'checkedIn', private.fmt(r.checked_in), 'certOpen', f.cert_open);
    end if;
    update public.registrations set checked_in = now() where id = r.id returning * into r;
    return jsonb_build_object('ok', true, 'already', false, 'name', r.name, 'code', r.code,
      'checkedIn', private.fmt(r.checked_in), 'certOpen', f.cert_open);
  end if;

  if action = 'verify' then
    -- Public check behind the certificate's QR: only attended registrations are valid.
    select r2.* into r from public.registrations r2
    where r2.verify_token::text = lower(btrim(coalesce(p->>'token', ''))) and r2.checked_in is not null;
    if found then select * into f from public.forms where slug = r.form_slug and deleted_at is null; end if;
    if r.id is null or f.slug is null then
      perform pg_sleep(0.3);
      return jsonb_build_object('ok', false, 'error', 'not_found');
    end if;
    return jsonb_build_object('ok', true, 'name', r.name, 'code', r.code,
      'title', regexp_replace(f.title, '\s*\n\s*', ' ', 'g'),
      'startsAt', coalesce(to_char(f.starts_at at time zone 'Asia/Baghdad', 'YYYY-MM-DD"T"HH24:MI') || '+03:00', ''),
      'checkedIn', private.fmt(r.checked_in), 'org', private.settings_json()->>'org_ar');
  end if;

  -- Admin
  if not private.is_admin(p->>'key') then
    perform pg_sleep(0.3); -- slows down key guessing
    return jsonb_build_object('ok', false, 'error', 'bad_key');
  end if;

  if action = 'auth' then return jsonb_build_object('ok', true); end if;

  if action = 'forms.list' then
    return jsonb_build_object('ok', true,
      'forms', coalesce((select jsonb_agg(private.form_json(x, true) order by x.created_at)
                         from public.forms x where x.deleted_at is null), '[]'::jsonb));
  end if;

  if action = 'forms.save' then
    ff := coalesce(p->'form', '{}'::jsonb);
    v_slug := btrim(coalesce(ff->>'slug', ''));
    if v_slug !~ '^[A-Za-z0-9][A-Za-z0-9-]{1,59}$' then return jsonb_build_object('ok', false, 'error', 'bad_slug'); end if;
    if private.clean(ff->>'title', 300) = '' then return jsonb_build_object('ok', false, 'error', 'missing'); end if;
    v_dl := btrim(private.digits(ff->>'deadline'));
    if v_dl <> '' and v_dl !~ '^\d{4}-\d{2}-\d{2}$' then return jsonb_build_object('ok', false, 'error', 'bad_date'); end if;
    v_cap := coalesce(nullif(regexp_replace(private.digits(ff->>'capacity'), '\D', '', 'g'), '')::int, 0);

    if coalesce((p->>'isNew')::boolean, false) then
      if exists (select 1 from public.forms where slug = v_slug) then
        return jsonb_build_object('ok', false, 'error', 'slug_taken');
      end if;
      insert into public.forms (slug, title, subtitle, deadline, status, when_text, where_text, details, code_prefix, capacity)
      values (v_slug, private.clean(ff->>'title', 300), private.clean(ff->>'subtitle', 200), nullif(v_dl, '')::date,
              case when ff->>'status' in ('open', 'closed', 'auto') then ff->>'status' else 'auto' end,
              private.clean(ff->>'when', 300), private.clean(ff->>'where', 300), left(coalesce(ff->>'details', ''), 8000),
              coalesce(nullif(left(regexp_replace(upper(coalesce(ff->>'codePrefix', '')), '[^A-Z0-9]', '', 'g'), 12), ''), 'REG'),
              v_cap);
      -- certificate fields keep their defaults unless given
      update public.forms set
        cert_open = coalesce((ff->>'certOpen')::boolean, cert_open),
        cert_title = coalesce(nullif(private.clean(ff->>'certTitle', 120), ''), cert_title),
        cert_intro = coalesce(nullif(private.clean(ff->>'certIntro', 300), ''), cert_intro),
        cert_body = coalesce(nullif(left(btrim(coalesce(ff->>'certBody', '')), 1000), ''), cert_body),
        cert_occasion = case when ff ? 'certOccasion' then left(btrim(coalesce(ff->>'certOccasion', '')), 600) else cert_occasion end,
        cert_closing = case when ff ? 'certClosing' then left(btrim(coalesce(ff->>'certClosing', '')), 300) else cert_closing end,
        cert_signer_name = coalesce(nullif(private.clean(ff->>'certSignerName', 120), ''), cert_signer_name),
        cert_signer_title = coalesce(nullif(private.clean(ff->>'certSignerTitle', 160), ''), cert_signer_title),
        starts_at = case when ff ? 'startsAt' then
          case when btrim(coalesce(ff->>'startsAt', '')) ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}'
            then (left(btrim(ff->>'startsAt'), 16) || ':00')::timestamp at time zone 'Asia/Baghdad' else null end
          else starts_at end,
        map_url = case when ff ? 'mapUrl' then
          case when btrim(coalesce(ff->>'mapUrl', '')) ~* '^https://\S+$' then left(btrim(ff->>'mapUrl'), 500) else '' end
          else map_url end
      where slug = v_slug;
    else
      update public.forms set
        title = private.clean(ff->>'title', 300),
        subtitle = private.clean(ff->>'subtitle', 200),
        deadline = nullif(v_dl, '')::date,
        status = case when ff->>'status' in ('open', 'closed', 'auto') then ff->>'status' else 'auto' end,
        when_text = private.clean(ff->>'when', 300),
        where_text = private.clean(ff->>'where', 300),
        details = left(coalesce(ff->>'details', ''), 8000),
        capacity = v_cap,
        cert_open = coalesce((ff->>'certOpen')::boolean, cert_open),
        cert_title = coalesce(nullif(private.clean(ff->>'certTitle', 120), ''), cert_title),
        cert_intro = coalesce(nullif(private.clean(ff->>'certIntro', 300), ''), cert_intro),
        cert_body = coalesce(nullif(left(btrim(coalesce(ff->>'certBody', '')), 1000), ''), cert_body),
        cert_occasion = case when ff ? 'certOccasion' then left(btrim(coalesce(ff->>'certOccasion', '')), 600) else cert_occasion end,
        cert_closing = case when ff ? 'certClosing' then left(btrim(coalesce(ff->>'certClosing', '')), 300) else cert_closing end,
        cert_signer_name = case when ff ? 'certSignerName' then private.clean(ff->>'certSignerName', 120) else cert_signer_name end,
        cert_signer_title = coalesce(nullif(private.clean(ff->>'certSignerTitle', 160), ''), cert_signer_title),
        starts_at = case when ff ? 'startsAt' then
          case when btrim(coalesce(ff->>'startsAt', '')) ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}'
            then (left(btrim(ff->>'startsAt'), 16) || ':00')::timestamp at time zone 'Asia/Baghdad' else null end
          else starts_at end,
        map_url = case when ff ? 'mapUrl' then
          case when btrim(coalesce(ff->>'mapUrl', '')) ~* '^https://\S+$' then left(btrim(ff->>'mapUrl'), 500) else '' end
          else map_url end,
        postponed = case when ff ? 'postponed' then (ff->>'postponed') = 'true' else postponed end,
        postponed_from = case when ff ? 'postponedFrom' then
          case when btrim(coalesce(ff->>'postponedFrom', '')) ~ '^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}'
            then (left(btrim(ff->>'postponedFrom'), 16) || ':00')::timestamp at time zone 'Asia/Baghdad' else null end
          else postponed_from end
      where slug = v_slug and deleted_at is null;
      if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;
    end if;
    select * into f from public.forms where slug = v_slug;
    return jsonb_build_object('ok', true, 'form', private.form_json(f, true));
  end if;

  if action = 'forms.delete' then
    -- Hides the form; its registrations stay in the database.
    update public.forms set deleted_at = now() where slug = p->>'slug' and deleted_at is null;
    if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;
    return jsonb_build_object('ok', true);
  end if;

  if action = 'settings.save' then
    foreach k in array array['org_ar', 'org_en', 'logo_url', 'home_url'] loop
      if (p->'settings') ? k then
        v := private.clean(p->'settings'->>k, 300);
        if k in ('logo_url', 'home_url') and v <> '' and v !~* '^https://' and v !~ '^assets/' then v := ''; end if;
        insert into public.settings (key, value) values (k, v)
        on conflict (key) do update set value = excluded.value;
      end if;
    end loop;
    return jsonb_build_object('ok', true, 'settings', private.settings_json());
  end if;

  if action = 'key.change' then
    if length(coalesce(p->>'newKey', '')) < 8 then return jsonb_build_object('ok', false, 'error', 'weak_key'); end if;
    update public.admin_secret set key_hash = extensions.crypt(p->>'newKey', extensions.gen_salt('bf')) where id = 1;
    return jsonb_build_object('ok', true);
  end if;

  -- Actions on one form's registrations
  select * into f from public.forms where slug = p->>'form' and deleted_at is null for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'no_form'); end if;

  if action = 'regs.list' then
    return jsonb_build_object('ok', true, 'capacity', f.capacity, 'regs', private.regs(f));
  end if;

  if action = 'self.rotate' then
    update public.forms set self_token = substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)
    where slug = f.slug returning self_token into v;
    return jsonb_build_object('ok', true, 'selfToken', v);
  end if;

  if action = 'regs.add' then
    return private.add_reg(f, p); -- allowed even when the form is closed
  end if;

  select * into r from public.registrations where form_slug = f.slug and code = v_code;
  if not found then return jsonb_build_object('ok', false, 'error', 'not_found'); end if;

  if action = 'regs.update' then
    v_name := private.clean(p->>'name', 120); v_work := private.clean(p->>'work', 160);
    v_email := private.clean(p->>'email', 160); v_phone := private.norm_phone(p->>'phone');
    if v_name = '' or v_work = '' or (v_email <> '' and v_email !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$')
       or length(regexp_replace(v_phone, '\D', '', 'g')) < 7 then
      return jsonb_build_object('ok', false, 'error', 'missing');
    end if;
    if exists (select 1 from public.registrations where form_slug = f.slug and phone = v_phone and id <> r.id) then
      return jsonb_build_object('ok', false, 'error', 'phone_taken');
    end if;
    update public.registrations set name = v_name, work = v_work, phone = v_phone, email = v_email where id = r.id;
    return jsonb_build_object('ok', true, 'reg', private.reg(f, v_code));
  end if;

  if action = 'regs.delete' then
    delete from public.registrations where id = r.id;
    return jsonb_build_object('ok', true);
  end if;

  if action = 'checkin' then
    if coalesce((p->>'undo')::boolean, false) then
      update public.registrations set checked_in = null where id = r.id;
    elsif r.checked_in is not null then
      return jsonb_build_object('ok', true, 'already', true, 'reg', private.reg(f, v_code));
    else
      update public.registrations set checked_in = now() where id = r.id;
    end if;
    return jsonb_build_object('ok', true, 'reg', private.reg(f, v_code));
  end if;

  return jsonb_build_object('ok', false, 'error', 'unknown_action');
end $$;

revoke all on function public.api(jsonb) from public;
grant usage on schema public to anon, authenticated;
grant execute on function public.api(jsonb) to anon, authenticated;

-- ---------- first data ----------

insert into public.settings (key, value) values
  ('org_ar', 'مؤسسة الوائلي الفكرية'),
  ('org_en', 'Al-Waely Intellectual Foundation'),
  ('logo_url', ''),
  ('home_url', '')
on conflict (key) do nothing;

-- Seminar text as supplied by the client. Do not edit wording.
insert into public.forms (slug, title, subtitle, deadline, status, when_text, where_text, details, code_prefix)
values (
  'human-rights-2026',
  $txt$حقوق الإنسان .. في فكر العلامة الوائلي
ومناهضته للعنف ضد المرأة$txt$,
  'ندوة حوارية',
  '2026-12-10',
  'auto',
  'الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦',
  E'على حدائق وأروقة متحف الوائلي\nالكائن في مدينة الكاظمية',
  $txt$... 《 دعوة حضور ندوة 》 ...

تتشرف ؛
{ مؤسسة الوائلي الفكرية }
ومركز الوائلي للفكر والحوار

وبالتعاون مع :
[ متحف العلامة الدكتور الوائلي ]
قسم الشؤون الثقافية والسياحية
في أمانة بغداد

بدعوتكم ؛ لحضور الندوة الموسومة :

《 حقوق الإنسان .. في فكر العلامة الوائلي
ومناهضته للعنف ضد المرأة 》

تزامناً مع حلول مناسبتي :
اليوم العالمي لإعلان حقوق الإنسان
وحملة الـ ١٦ يوماً
لمناهضة العنف ضد المرأة
في الـ ١٠ من كانون الأول

والتي
سيحاضر فيها كلٌّ من :

الدكتور وائل الطائي
سبط الشيخ الوائلي
رئيس مركز الوائلي للفكر والحوار

و
الدكتورة يسرى العلاق
مدير عام الدائرة الوطنية للمرأة العراقية في الأمانة العامة لمجلس الوزراء

وييسر الندوة :
الأكاديمية والإعلامية
الدكتورة ندى العابدي

وذلك في الساعة 3:00 من عصر يوم الخميس ١٠ . ١٢ . ٢٠٢٦
على حدائق وأروقة متحف الوائلي
الكائن في مدينة الكاظمية
والمبينة خريطته في موقع اللوكيشن
👇🏻👇🏻👇🏻
https://maps.app.goo.gl/MuXchdjGgAaxHcPz7?g_st=ac

وينتظركم في الندوة :
🔸️ معرض صوري على هامش الندوة
🔸️ توزيع مطبوع للشيخ الوائلي
🔸️ توزيع شهادات مشاركة للحضور
🔸️ جولة ميدانية في أجنحة المتحف

ولتأكيد حضوركم
يرجى تأكيد اسمكم في الرابط أدناه👇🏻
https://sakran707.github.io/waeli/human-rights-2026

بيت الوائلي ،، بيتكم جميعاً

.. حضوركم ؛ تعزيز للحقوق ولإحقاقها ..

والدعوة .. عامة$txt$,
  'WAELI'
)
on conflict (slug) do nothing;

-- Spelling as on the foundation's logo (only replaces the earlier default).
update public.settings set value = 'Al-Waely Intellectual Foundation'
where key = 'org_en' and value = 'Al-Waeli Intellectual Foundation';

-- Event times and map for the seeded seminar (only if not set yet).
update public.forms set starts_at = '2026-12-10 15:00'::timestamp at time zone 'Asia/Baghdad',
  map_url = 'https://maps.app.goo.gl/MuXchdjGgAaxHcPz7'
where slug = 'human-rights-2026' and starts_at is null;
update public.forms set starts_at = '2026-12-12 15:00'::timestamp at time zone 'Asia/Baghdad',
  map_url = 'https://maps.app.goo.gl/MuXchdjGgAaxHcPz7'
where slug = 'women-media-2026' and starts_at is null;
