# Rent Safar website

Next.js (App Router), TypeScript, Tailwind CSS, Lucide icons. Booking enquiries go to WhatsApp.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build      # do this once before your first deploy
```

Commit the `package-lock.json` that `npm install` creates.

## Deploy

1. Create a GitHub repository and upload this folder.
2. In Vercel: **Add New > Project**, import the repository.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` (your final address, e.g. `https://www.yourdomain.com`, no trailing slash), then deploy.
4. In Vercel: **Project > Settings > Domains**, add your domain (both with and without `www`).
5. In Hostinger: **Domains > your domain > DNS**, add exactly the records Vercel shows. Remove old `A`/`CNAME` records for the same names. Keep your `MX` records if you use email on the domain.
6. Redeploy after changing any environment variable.

Vercel's free Hobby plan is for non-commercial use. A rental business needs a paid plan (or another host).

## Before launch

- [ ] **Check the prices.** Nexon (₹1,299), Venue (₹1,299) and Creta (₹1,399) are cheaper than Swift (₹1,499) and Brezza (₹2,199). They are entered exactly as supplied.
- [ ] **Add photos** of your own vehicles to `public/vehicles/`, named by slug (`swift.webp`, `scram-411.jpg`). Landscape 8:5, about 1200×750. Add `public/hero.webp` (4:3) for the homepage. Until then, illustrations are shown.
- [ ] Set business hours and your Google Business Profile link in `lib/site.ts` (or in the dashboard).
- [ ] Read the Terms and Privacy pages, ideally with a lawyer. Add your deposit, fuel, kilometre, cancellation and damage rules.
- [ ] Confirm the FAQ answers in `lib/content.ts`, `app/cars/page.tsx` and `app/bikes/page.tsx` match how you operate (long-term rental, licences, trips outside Assam).
- [ ] Confirm that you hold the licences and vehicle permits needed to rent self-drive vehicles in Assam.

## Admin dashboard (optional, uses Supabase)

Without this, the site works fully from the built-in vehicle list.

1. Create a project at supabase.com.
2. Open **SQL Editor**, paste all of `supabase/schema.sql`, run it once.
3. **Authentication > Users > Add user** with your email and a strong password. In the sign-in settings, turn off new user sign-ups.
4. In SQL Editor run:
   `insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';`
5. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` (the anon/publishable key, **never** the service-role/secret key) to Vercel, and redeploy.
6. Sign in at `/admin`.

Notes:
- Website changes appear within about a minute.
- Sessions last about an hour, then you sign in again.
- Vehicles cannot be deleted from the dashboard. Mark them unavailable, or delete the row in Supabase.
- The enquiry list only includes booking-form submissions, not direct calls or WhatsApp chats. It is not proof the customer pressed send.
- The public enquiry endpoint has a honeypot and validation but no rate limit. If you get spam, add a Vercel Firewall rate-limit rule for `/api/enquiry`.

## Getting found on Google

1. Create and verify a **Google Business Profile** with exactly the same name, address and phone as the site. For "near me" searches this usually matters more than anything on the site. Check that the map pin is on your door.
2. Add the site to **Google Search Console** (put the code in `GOOGLE_SITE_VERIFICATION`) and submit `/sitemap.xml`.
3. Ask real customers for Google reviews. Add genuine ones, with permission, to `REVIEWS` in `lib/content.ts`.
4. Add real photos and keep prices current.

No website can guarantee a ranking. FAQ markup is included, but Google no longer shows FAQ drop-downs in search results.

## Where things are

| What | File |
|---|---|
| Vehicles, prices, descriptions | `lib/vehicles.ts` (dashboard overrides once enabled) |
| Contact details, hours, map | `lib/site.ts` |
| WhatsApp message and date rules | `lib/booking.ts` |
| SEO titles and schema | `lib/seo.ts`, each `app/**/page.tsx` |
| Colours | `app/globals.css` |
