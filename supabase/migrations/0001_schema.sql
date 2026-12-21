-- =====================================================================
-- Thirumurugan Enterprises — Initial Schema (Phase 4)
-- Supabase PostgreSQL. Run in the Supabase SQL editor or via CLI.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- locations
-- ---------------------------------------------------------------------
create table public.locations (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.location_translations (
  id           uuid primary key default gen_random_uuid(),
  location_id  uuid not null references public.locations(id) on delete cascade,
  language     text not null check (language in ('en','ta')),
  name         text not null,
  description  text,
  unique (location_id, language)
);

-- ---------------------------------------------------------------------
-- properties
-- ---------------------------------------------------------------------
create table public.properties (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  property_type text not null check (property_type in
                ('residential_plot','agricultural_land','individual_house','apartment','commercial','rental')),
  listing_type  text not null check (listing_type in ('sale','rent')),
  price         numeric(14,2),
  area          numeric(12,2),
  area_unit     text not null default 'sqft' check (area_unit in ('sqft','sqm','cents','acre')),
  location_id   uuid references public.locations(id) on delete set null,
  address       text,
  status        text not null default 'available' check (status in ('available','sold','rented','upcoming')),
  is_featured   boolean not null default false,
  is_published  boolean not null default false,
  latitude      numeric(10,7),
  longitude     numeric(10,7),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table public.property_translations (
  id           uuid primary key default gen_random_uuid(),
  property_id  uuid not null references public.properties(id) on delete cascade,
  language     text not null check (language in ('en','ta')),
  title        text not null,
  description  text,
  amenities    text[],
  slug         text,
  unique (property_id, language)
);

create table public.property_images (
  id            uuid primary key default gen_random_uuid(),
  property_id   uuid not null references public.properties(id) on delete cascade,
  image_url     text not null,
  alt_text      text,
  display_order integer not null default 0,
  is_cover      boolean not null default false,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- enquiries
-- ---------------------------------------------------------------------
create table public.enquiries (
  id                uuid primary key default gen_random_uuid(),
  customer_name     text not null,
  mobile_number     text not null,
  email             text,
  service_type      text,
  preferred_location text,
  budget            text,
  message           text,
  enquiry_status    text not null default 'new' check (enquiry_status in ('new','contacted','completed','closed')),
  admin_notes       text,
  created_at        timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- testimonials
-- ---------------------------------------------------------------------
create table public.testimonials (
  id               uuid primary key default gen_random_uuid(),
  customer_name    text not null,
  testimonial_text text not null,
  language         text not null default 'en' check (language in ('en','ta')),
  rating           integer check (rating between 1 and 5),
  is_approved      boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- admin profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------
create table public.admin_profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  role        text not null default 'admin' check (role in ('admin','editor')),
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- site settings (key -> jsonb)
-- ---------------------------------------------------------------------
create table public.site_settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------
create index idx_properties_type       on public.properties(property_type);
create index idx_properties_listing    on public.properties(listing_type);
create index idx_properties_status     on public.properties(status);
create index idx_properties_featured   on public.properties(is_featured) where is_featured;
create index idx_properties_location   on public.properties(location_id);
create index idx_properties_published  on public.properties(is_published) where is_published;
create index idx_prop_trans_prop       on public.property_translations(property_id);
create index idx_prop_images_prop      on public.property_images(property_id, display_order);
create index idx_enquiries_status      on public.enquiries(enquiry_status);
create index idx_enquiries_created     on public.enquiries(created_at desc);
create index idx_testimonials_approved on public.testimonials(is_approved) where is_approved;

-- ---------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------
create trigger trg_locations_updated     before update on public.locations       for each row execute function public.set_updated_at();
create trigger trg_properties_updated    before update on public.properties      for each row execute function public.set_updated_at();
create trigger trg_testimonials_updated  before update on public.testimonials    for each row execute function public.set_updated_at();
create trigger trg_settings_updated      before update on public.site_settings   for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- Seed: initial service locations + default site settings
-- ---------------------------------------------------------------------
insert into public.locations (name, slug) values
  ('Nainarkuppam', 'nainarkuppam'),
  ('Othiyur',      'othiyur'),
  ('Cheyyur',      'cheyyur'),
  ('Chengalpattu', 'chengalpattu');

insert into public.site_settings (key, value) values
  ('business', '{
    "name": "THIRUMURUGAN ENTERPRISES",
    "proprietor": "Sengen(i) (A) Raja",
    "phones": ["+91 99405 91551", "+91 97877 58369"],
    "email": "thirumuruganenterprises2003@gmail.com",
    "address": "No. 225, Othiyur Ellaiamman Koil Check Post, Nainarkuppam Post, Cheyyur Taluk, Chengalpattu District, Tamil Nadu - 603302",
    "working_hours": "Monday - Saturday, 9:00 AM - 6:00 PM",
    "social": {}
  }'::jsonb),
  ('homepage', '{"featured_property_ids": []}'::jsonb);
