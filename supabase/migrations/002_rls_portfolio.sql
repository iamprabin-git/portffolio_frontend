-- Required when using anon / publishable keys with PostgREST (service_role bypasses RLS).
-- Safe to re-run: drops policies by name first.

alter table public.site_content enable row level security;
alter table public.inquiries enable row level security;

drop policy if exists "site_content_select" on public.site_content;
drop policy if exists "site_content_insert" on public.site_content;
drop policy if exists "site_content_update" on public.site_content;
drop policy if exists "site_content_delete" on public.site_content;

create policy "site_content_select" on public.site_content for select using (true);
create policy "site_content_insert" on public.site_content for insert with check (true);
create policy "site_content_update" on public.site_content for update using (true) with check (true);
create policy "site_content_delete" on public.site_content for delete using (true);

drop policy if exists "inquiries_select" on public.inquiries;
drop policy if exists "inquiries_insert" on public.inquiries;
drop policy if exists "inquiries_update" on public.inquiries;
drop policy if exists "inquiries_delete" on public.inquiries;

create policy "inquiries_select" on public.inquiries for select using (true);
create policy "inquiries_insert" on public.inquiries for insert with check (true);
create policy "inquiries_update" on public.inquiries for update using (true);
create policy "inquiries_delete" on public.inquiries for delete using (true);
