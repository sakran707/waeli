-- 2026-12-08: certificates available as soon as attendance is recorded.
alter table public.forms alter column cert_open set default true;
update public.forms set cert_open = true where deleted_at is null;
