-- 2026-12-08: certificate shows the event date and place; signer is the foundation's president.
create or replace function private.cert_json(f public.forms) returns jsonb
language sql stable as $$
  select jsonb_build_object(
    'title', f.cert_title, 'intro', f.cert_intro,
    'body', replace(f.cert_body, '{العنوان}', regexp_replace(f.title, '\s*\n\s*', ' ', 'g')),
    'signerName', f.cert_signer_name, 'signerTitle', f.cert_signer_title,
    'startsAt', coalesce(to_char(f.starts_at at time zone 'Asia/Baghdad', 'YYYY-MM-DD"T"HH24:MI') || '+03:00', ''),
    'where', f.where_text)
$$;

alter table public.forms alter column cert_signer_name set default 'الدكتور وائل الطائي';
update public.forms set cert_signer_name = 'الدكتور وائل الطائي', cert_signer_title = 'رئيس مؤسسة الوائلي الفكرية'
where deleted_at is null;
