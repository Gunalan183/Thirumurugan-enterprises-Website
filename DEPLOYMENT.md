# Deployment Guide — Thirumurugan Enterprises Website

## 1. Deploy to Vercel

The repo is connected to GitHub (`Gunalan183/Thirumurugan-enterprises-Website`).

**Option A — Vercel dashboard (recommended):**
1. Go to https://vercel.com → **Add New → Project** → import the GitHub repo
2. Framework preset: **Vite** (auto-detected). Build: `npm run build`, Output: `dist`
3. **Environment Variables** — add for Production (and Preview):
   - `VITE_SUPABASE_URL` = your project URL
   - `VITE_SUPABASE_ANON_KEY` = your anon/publishable key
4. Deploy. `vercel.json` already provides security headers + SPA rewrites.

**Option B — Vercel CLI:**
```bash
npm i -g vercel
vercel login
vercel link
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
vercel --prod
```

## 2. Post-deploy verification

- [ ] `https://<domain>/en` and `/ta` load
- [ ] `/en/properties` shows real listings (publish via `/admin` first)
- [ ] Enquiry form submits → check Supabase `enquiries` table
- [ ] WhatsApp / call / maps links work
- [ ] Response headers include CSP/HSTS (check DevTools → Network)

## 3. Domain

- Add custom domain in Vercel → Domains. HTTPS is automatic.
- Update `public/robots.txt` sitemap comment with the real domain.
- Canonical/OG URLs use `window.location.origin` — no code change needed.

## 4. Get indexed (required to rank for "Thirumurugan Enterprises Othiyur/ECR")

1. **Google Search Console** — verify domain (DNS or HTML file), then submit `https://<domain>/sitemap.xml`
2. **Google Business Profile** — create listing: name "Thirumurugan Enterprises", address No. 225, Othiyur, Cheyyur Taluk, Chengalpattu 603302, category "Real estate agency". This drives the map pack for local searches.
3. **Reviews** — ask customers for Google reviews; biggest local ranking factor.
4. **Citations** — list on JustDial, Sulekha, IndiaMART, Bing Places.

## 5. Pre-launch checklist

- [ ] Admin user created + `admin_profiles` row (see SUPABASE_SETUP.md §4)
- [ ] Real property photos uploaded via admin (replace dev samples)
- [ ] Approved testimonials added
- [ ] Social links filled in admin → Settings (enables `sameAs` later)
- [ ] OG image: add a 1200×630 branded image to `public/images/` and set `og:image` in `usePageTitle.js`
- [ ] Service-role key rolled (was shared in chat during setup)
- [ ] Test enquiry row deleted via admin
