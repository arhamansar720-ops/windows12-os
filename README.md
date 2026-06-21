# Windows 12 — Concept Prototype

A high-fidelity desktop OS concept blending Windows 11's Mica/Fluent system
with macOS Tahoe's Liquid Glass — built as a real Next.js app with working
login, a window manager, a functional iframe-based browser, and a settings
page wired to Supabase auth.

Every session starts fresh: signing in clears any previous session first,
windows/notes/files are never persisted, and signing out (Start menu → power,
or Settings → Sign out) returns you to the login screen with a clean slate.

## What's inside

- `app/page.tsx` — boot sequence → login screen → desktop
- `components/LoginScreen.tsx` — Supabase email/password auth (sign in + sign up), with a demo-mode fallback if no Supabase project is connected yet
- `components/Desktop.tsx` — the window manager (drag, resize, snap, focus/z-order, minimize/maximize), taskbar, Start menu, widgets panel, action center, and all app bodies (File Explorer, **functional Browser**, Notes, Settings, Terminal, Calculator, Mail, Photos, Music, Clock, Recycle Bin, App Store)
- `lib/supabaseClient.ts` — Supabase browser client, reads from env vars
- `app/globals.css` — the full design system ("Aero Glass Revival")

### The browser app
The Browser window loads real sites in an `<iframe>` with a working address
bar, back/forward, reload, and a home/new-tab page with quick links. Some
sites refuse to be embedded for security reasons (`X-Frame-Options` /
`Content-Security-Policy: frame-ancestors`) — `example.com`, `wikipedia.org`,
`info.cern.ch`, and `neverssl.com` are reliable demo destinations. This is a
genuine limitation of iframes on the open web, not a bug in the prototype.

## Run it locally

```bash
npm install
cp .env.local.example .env.local   # then fill in your Supabase values (optional — demo mode works without it)
npm run dev
```

Open http://localhost:3000.

Without Supabase env vars set, the login screen runs in **demo mode**: any
email + password combination signs you in, so the whole prototype is
clickable immediately.

## Connect Supabase (for real auth)

1. Go to [supabase.com](https://supabase.com) → **New Project**.
   - Pick a name, a region close to you, and a strong database password (save it somewhere safe).
2. Once it's provisioned: **Project Settings → API**.
   - Copy the **Project URL** and the **anon public** key.
3. **Authentication → Providers** → make sure **Email** is enabled.
4. **Authentication → URL Configuration** → set the Site URL once you have your Vercel domain (you can come back and update this after deploying).
5. Locally, create `.env.local` from `.env.local.example` and paste in the URL + anon key. Restart `npm run dev`.

That's it — no database tables are required for this prototype since it
doesn't persist any files or notes by design ("start fresh every time").
If you later want notes/files to actually save, add a table (e.g. `notes`)
and wire `components/Desktop.tsx`'s Notes app to read/write it with the
Supabase client — happy to build that out when you're ready.

## Deploy to Vercel + connect your domain

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Windows 12 concept prototype"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New… → Project** → import that GitHub repo. Vercel auto-detects Next.js — no config needed.
3. Before deploying, expand **Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (same values as your `.env.local`)
4. Click **Deploy**. You'll get a `your-project.vercel.app` URL immediately.
5. **Project Settings → Domains** → add your custom domain. Vercel shows you the exact DNS record to add (an `A` record to `76.76.21.21`, or a `CNAME` to `cname.vercel-dns.com`, depending on whether it's a root domain or subdomain).
6. Add that record at your domain registrar (same place you manage DNS for your other domains). Propagation usually takes anywhere from a few minutes to a few hours.
7. Once the domain is live, go back to Supabase → **Authentication → URL Configuration** and update the Site URL (and Redirect URLs if you add email confirmation links) to your real domain.

## Notes on scope

This is a prototype, not a production OS shell — a few deliberate
simplifications:
- The window manager and most app logic live in a single imperative module (`bootDesktopEngine` inside `Desktop.tsx`) rather than being split into many small React components. This mirrors how a real desktop environment's window manager works (direct DOM control for drag/resize performance) and was the fastest path to something this detailed without sacrificing the interaction quality.
- The browser is single-tab; the tab bar is visual chrome for now. Multi-tab state would be a natural next step.
- Notes/Explorer/Mail/Photos intentionally show empty states — "start fresh every time" was a specific requirement, so nothing is pre-seeded.
