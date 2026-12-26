# Architecture (free forever)

```
┌──────────────────────────┐
│  thelightuponlight.org   │  Vercel (primary) + GitHub Pages mirror
│  (Vite + React)          │
└────────────┬─────────────┘
             │
     ┌───────┴────────┐
     ▼                ▼
 Blog posts        Forms
 (Supabase         (FormSubmit → org email)
  Postgres +       free forever
  Storage +
  Google Auth
  for /admin)
```

No Render / Strapi / Decap required for the public site or blog editing.

### Final links

| What | URL |
| --- | --- |
| Website | https://thelightuponlight.org/ |
| Blog | https://thelightuponlight.org/blog |
| Admin (Google login) | https://thelightuponlight.org/admin |
| GitHub Pages mirror | https://rohan5993.github.io/Light-Upon-Light-/ |

### Required env (site)

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |

### Optional

| Variable | Purpose |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe Checkout (server / Vercel only) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signature verify |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Optional; Checkout redirect does not require it yet |
| `VITE_EMAILJS_*` | Donation thank-you emails |

Editors are allowlisted in Supabase table `cms_blog_editors`. Schema: `supabase/schema.sql`.
