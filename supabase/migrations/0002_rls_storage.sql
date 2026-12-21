-- =====================================================================
-- Thirumurugan Enterprises — Row Level Security + Storage (Phase 4)
-- =====================================================================

-- ---------------------------------------------------------------------
-- is_admin() helper — security definer so it can read admin_profiles
-- even when admin_profiles RLS would hide rows.
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.admin_profiles where id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------
-- Enable RLS on all tables
-- ---------------------------------------------------------------------
alter table public.locations             enable row level security;
alter table public.location_translations enable row level security;
alter table public.properties            enable row level security;
alter table public.property_translations enable row level security;
alter table public.property_images       enable row level security;
alter table public.enquiries             enable row level security;
alter table public.testimonials          enable row level security;
alter table public.admin_profiles        enable row level security;
alter table public.site_settings         enable row level security;

-- ---------------------------------------------------------------------
-- LOCATIONS — public read active; admin full control
-- ---------------------------------------------------------------------
create policy "locations_public_read" on public.locations
  for select using (is_active = true);

create policy "locations_admin_all" on public.locations
  for all using (public.is_admin()) with check (public.is_admin());

create policy "location_translations_public_read" on public.location_translations
  for select using (
    exists (select 1 from public.locations l where l.id = location_id and l.is_active)
  );

create policy "location_translations_admin_all" on public.location_translations
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- PROPERTIES — public sees published only; admin full control
-- ---------------------------------------------------------------------
create policy "properties_public_read" on public.properties
  for select using (is_published = true);

create policy "properties_admin_all" on public.properties
  for all using (public.is_admin()) with check (public.is_admin());

create policy "property_translations_public_read" on public.property_translations
  for select using (
    exists (select 1 from public.properties p where p.id = property_id and p.is_published)
  );

create policy "property_translations_admin_all" on public.property_translations
  for all using (public.is_admin()) with check (public.is_admin());

create policy "property_images_public_read" on public.property_images
  for select using (
    exists (select 1 from public.properties p where p.id = property_id and p.is_published)
  );

create policy "property_images_admin_all" on public.property_images
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- ENQUIRIES — anyone may INSERT (contact form); only admin can read/update
-- ---------------------------------------------------------------------
create policy "enquiries_public_insert" on public.enquiries
  for insert with check (
    char_length(customer_name) between 2 and 120
    and char_length(mobile_number) between 10 and 15
  );

create policy "enquiries_admin_read" on public.enquiries
  for select using (public.is_admin());

create policy "enquiries_admin_update" on public.enquiries
  for update using (public.is_admin()) with check (public.is_admin());

-- no delete policy for public; admin delete via service role if ever needed
create policy "enquiries_admin_delete" on public.enquiries
  for delete using (public.is_admin());

-- ---------------------------------------------------------------------
-- TESTIMONIALS — public sees approved only; admin manages all
-- ---------------------------------------------------------------------
create policy "testimonials_public_read" on public.testimonials
  for select using (is_approved = true);

create policy "testimonials_admin_all" on public.testimonials
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- ADMIN PROFILES — user reads own row; admin reads all
-- ---------------------------------------------------------------------
create policy "admin_profiles_self_read" on public.admin_profiles
  for select using (id = auth.uid());

create policy "admin_profiles_admin_all" on public.admin_profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- SITE SETTINGS — public read; admin write
-- ---------------------------------------------------------------------
create policy "site_settings_public_read" on public.site_settings
  for select using (true);

create policy "site_settings_admin_write" on public.site_settings
  for insert with check (public.is_admin());

create policy "site_settings_admin_update" on public.site_settings
  for update using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- STORAGE — public-read bucket for property images; admin uploads
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do nothing;

create policy "property_images_public_read" on storage.objects
  for select using (bucket_id = 'property-images');

create policy "property_images_admin_insert" on storage.objects
  for insert with check (bucket_id = 'property-images' and public.is_admin());

create policy "property_images_admin_update" on storage.objects
  for update using (bucket_id = 'property-images' and public.is_admin());

create policy "property_images_admin_delete" on storage.objects
  for delete using (bucket_id = 'property-images' and public.is_admin());
