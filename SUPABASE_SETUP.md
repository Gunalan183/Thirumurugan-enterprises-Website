# Supabase Setup — Thirumurugan Enterprises

## 1. Create the project

1. Go to https://supabase.com and create a new project (choose a region close to users, e.g. South Asia/Mumbai if available).
2. Wait for provisioning to finish.

## 2. Apply migrations

Option A — Dashboard SQL Editor:
- Open **SQL Editor** → paste and run `supabase/migrations/0001_schema.sql`, then `supabase/migrations/0002_rls_storage.sql` (in order).

Option B — Supabase CLI (if installed):
```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

The migrations create all 9 tables, indexes, triggers, RLS policies, the
`is_admin()` helper, and the public `property-images` storage bucket.
The 4 service locations and default `site_settings` rows are seeded automatically.

## 3. Environment variables

Copy `.env.example` to `.env` and fill in:

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon public key>
```

Find these in **Project Settings → API**. The anon key is safe for frontend
use — Row Level Security protects the data. Never put the service-role key
in frontend code or commit `.env`.

## 4. Create the admin user

1. **Authentication → Users → Add user** (or invite by email).
2. Note the user's UUID.
3. Insert an admin profile (SQL Editor):

```sql
insert into public.admin_profiles (id, full_name, role)
values ('<user-uuid>', 'Sengen(i) (A) Raja', 'admin');
```

Without this row, `is_admin()` returns false and admin policies deny access.

## 5. Verify

- Public site: properties/enquiries work once `is_published = true` rows exist.
- Admin login (Phase 5): `/admin/login` with the created credentials.
- Storage: upload test via admin panel once built.

## Current fallback behaviour

Until `.env` is configured, the frontend automatically uses clearly-labelled
development sample data (`src/data/devProperties.js`) and stores enquiries in
`localStorage`. Nothing breaks — the site just isn't live-backed yet.
