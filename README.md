# THIRUMURUGAN ENTERPRISES — Website

Premium bilingual (English / தமிழ்) real estate website for **Thirumurugan Enterprises** — property sale, purchase and rental services in Othiyur, Cheyyur, ECR (East Coast Road), Nainarkuppam and Chengalpattu, Tamil Nadu.

**Live stack:** React 19 + Vite + Tailwind CSS v4 + React Router v7 + Supabase (Postgres/Auth/Storage) + Framer Motion + GSAP.

## Quick start

```bash
npm install
cp .env.example .env   # fill in Supabase URL + anon key
npm run dev            # http://localhost:5173
```

| Command         | Purpose                    |
| --------------- | -------------------------- |
| `npm run dev`   | Dev server (port 5173)     |
| `npm run build` | Production build → `dist/` |
| `npm run lint`  | oxlint                     |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
  admin/            # /admin dashboard (auth-guarded, code-split)
  components/       # shared UI, homepage, properties, forms, layout
  constants/        # BUSINESS info, property types, locations
  context/          # LanguageContext (i18n)
  data/             # devProperties.js — labelled sample data fallback
  hooks/            # useProperties, usePageTitle (SEO), useAdminAuth
  i18n/translations/{en,ta}/   # all UI copy, both languages
  lib/supabase/     # client, queries, auth helpers
  pages/            # all public pages
  services/         # properties, enquiries, admin CRUD
supabase/migrations/  # 0001 schema, 0002 RLS + storage
public/             # favicon, robots.txt, sitemap.xml
vercel.json         # security headers + SPA rewrite
```

## Key features

- **Bilingual** — `/en/*` and `/ta/*` routes; language synced to URL, persisted in localStorage; Noto Sans Tamil typography
- **SEO** — per-page title/description/OG/canonical/hreflang, LocalBusiness + FAQPage JSON-LD, keywords/geo meta, sitemap + robots
- **Admin dashboard** — `/admin` (login required): properties CRUD with bilingual fields + image upload, enquiries workflow, testimonials moderation, locations, settings
- **Business integrations** — 2 WhatsApp numbers, click-to-call, email, enquiry form → Supabase (honeypot + time-trap + rate limit), Google Maps embed
- **Data layer** — live Supabase when configured; labelled dev samples otherwise (`DevDataNotice` badge hides when live)

## Documentation

- `SUPABASE_SETUP.md` — database setup, migrations, admin user creation
- `DEPLOYMENT.md` — Vercel deployment, env vars, post-launch SEO checklist

## Environment variables

See `.env.example`. Only the **anon/publishable** key goes in the frontend — never commit `.env` or any service-role key.
