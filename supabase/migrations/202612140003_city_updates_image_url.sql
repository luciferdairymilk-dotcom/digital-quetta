-- Digital Quetta — Add custom editorial image_url column & public city-media storage bucket
-- Enables Admin Console preset selection, safe URL override, and Supabase Storage media uploads.

alter table public.city_updates
  add column if not exists image_url text;

insert into storage.buckets (id, name, public)
values ('city-media', 'city-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read city-media" on storage.objects;
create policy "Public read city-media"
  on storage.objects for select
  using (bucket_id = 'city-media');

drop policy if exists "Admins insert city-media" on storage.objects;
create policy "Admins insert city-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'city-media' and public.is_admin());

drop policy if exists "Admins update city-media" on storage.objects;
create policy "Admins update city-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'city-media' and public.is_admin())
  with check (bucket_id = 'city-media' and public.is_admin());

drop policy if exists "Admins delete city-media" on storage.objects;
create policy "Admins delete city-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'city-media' and public.is_admin());
