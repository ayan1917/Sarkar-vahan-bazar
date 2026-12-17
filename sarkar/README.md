# Sarkar Vahan Bazar

React + Vite + Tailwind + Supabase used-bike marketplace.

## Setup
1. Create a free project at supabase.com. Open SQL Editor, paste `supabase/schema.sql`, run it (creates tables, security rules, image bucket and 4 sample bikes).
2. Authentication > Users > Add user (your admin email + password). Then Authentication > Sign In / Providers > turn OFF "Allow new users to sign up", so only you can log in.
3. `cp .env.example .env` and fill in the Supabase URL and anon key (Project Settings > API), your WhatsApp number (country code, no +, e.g. 919876543210), city, phone, Instagram and map search text.
4. `npm install` then `npm run dev` and open http://localhost:5173
5. Admin dashboard: /admin. Delete or edit the sample bikes there.

## Deploy (Vercel or Netlify, free)
Push to GitHub, import the repo, add the same `VITE_*` variables in the host's settings. Build command `npm run build`, output `dist`.
Single-page routing: Netlify needs `public/_redirects` containing `/* /index.html 200`; Vercel needs `vercel.json` with `{"rewrites":[{"source":"/(.*)","destination":"/"}]}`.
