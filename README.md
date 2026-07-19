# DhulMarket — Land Marketplace

Buy, sell, and rent land. Built with Next.js 14 (App Router), TypeScript,
Tailwind CSS, and Supabase (Auth, Postgres, Storage). PWA-ready.

## ⚠️ First: rotate your Supabase secret key

A Supabase **secret** key was shared in plain chat text again while this
project was being switched to a new Supabase instance. Treat it as
compromised: go to your Supabase project → **Settings → API** → regenerate
the secret/service-role key before deploying anything to production. Never
put the secret key in `NEXT_PUBLIC_*` env vars or in any file committed to
git — it belongs only in your hosting provider's server-side environment
variables, and this codebase does not use it anywhere on the client.

## 1. Set up Supabase

1. Open your project at https://supabase.com/dashboard.
2. Go to **SQL Editor → New query**, paste the contents of
   `supabase/schema.sql`, and run it. This creates all tables, enums,
   Row Level Security policies, and the two storage buckets
   (`land-images`, `avatars`).
3. Go to **Authentication → Providers**:
   - Enable **Email**.
   - Enable **Google** (add your Google OAuth client ID/secret — see
     https://supabase.com/docs/guides/auth/social-login/auth-google).
   - Enable **Phone** and configure an SMS provider (Twilio, MessageBird,
     etc.) under **Authentication → Providers → Phone** so verification
     codes can be sent.
4. Go to **Authentication → URL Configuration** and add your site URL
   (e.g. `https://your-site.netlify.app`) plus
   `https://your-site.netlify.app/auth/callback` as a redirect URL.
5. After you sign up once in the running app, make yourself an admin by
   running in the SQL editor:
   ```sql
   update public.profiles set is_admin = true where id = '<your-user-uuid>';
   ```
   (Find your UUID in **Authentication → Users**.)

## 2. Environment variables

Copy `.env.example` to `.env.local` for local development, and set the same
values in your Netlify site settings (**Site configuration → Environment
variables**) for production:

```
NEXT_PUBLIC_SUPABASE_URL=https://jykgwznfvttzfwvcujov.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...   # your publishable/anon key
SUPABASE_SERVICE_ROLE_KEY=...                       # server-only, rotate first (see above)
NEXT_PUBLIC_SITE_URL=https://your-site.netlify.app
```

## 3. Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## 4. Deploy to Netlify

This repo includes `netlify.toml` already configured with the official
Next.js runtime plugin.

1. Push this project to a GitHub/GitLab repo.
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
3. Netlify auto-detects the build command (`npm run build`) and publish
   directory from `netlify.toml`.
4. Add the environment variables from step 2 above.
5. Deploy. Netlify will install `@netlify/plugin-nextjs` automatically from
   `netlify.toml`.

## App icon

`public/icon.png` currently contains a placeholder 512×512 icon. Replace it
with your own square PNG (ideally 512×512, with a simplified version that
also reads well at small sizes) — the manifest and layout metadata already
point at this single file for all icon sizes.

## Project structure

```
src/
  app/            # Pages (App Router): home, marketplace, land/[id], sell,
                   # edit/[id], login, signup, profile, dashboard, messages,
                   # admin, about, contact, auth/callback
  components/      # Navbar, Footer, LandCard, Filters, ImageUploader,
                   # ImageGallery, MapView, ContactSellerCard, etc.
  hooks/useAuth.ts # Client-side auth/profile state
  lib/supabase/    # Browser + server Supabase clients
  lib/types.ts     # Shared TypeScript types
supabase/schema.sql # Full DB schema + RLS policies + storage buckets
```

## Notes on scope

This is a complete, working foundation covering every feature in the brief:
auth (email, Google OAuth, phone OTP), listings CRUD with photo uploads,
search/filter/sort marketplace, map-based location picking and display,
favorites, buyer↔seller messaging, listing reports, an admin panel for
approving/rejecting listings and managing users, and PWA installability.
Real-time message push notifications, email digests, and a fully generated
Supabase TypeScript schema (`supabase gen types typescript`) are natural
next additions once you're connected to your live project.
