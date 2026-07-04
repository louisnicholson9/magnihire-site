# Magnihire — magnihire.com

Production build of the Magnihire construction-recruitment website (Next.js App Router + Tailwind CSS v4), recreated from the design handoff in the parent folder. Two pages: a long-scroll homepage (`/`) and a contact page (`/contact`) with a real email backend.

## Local development

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Contact form email (Resend)

The form POSTs to `app/api/contact/route.ts`, which sends the inquiry via [Resend](https://resend.com) with a honeypot spam guard. Configure via environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required. Create a free key at resend.com. |
| `CONTACT_TO_EMAIL` | Where inquiries are delivered (default `louis@magnihire.com`). |
| `CONTACT_FROM_EMAIL` | Verified sender. Verify the `magnihire.com` domain in Resend (they give you 2–3 DNS records to add in GoDaddy), then use e.g. `Magnihire Website <notifications@magnihire.com>`. Until then the Resend test sender works. |

Without `RESEND_API_KEY` the form shows a graceful "email us directly" error — the site otherwise works fully.

## Deploying to magnihire.com (GoDaddy domain)

The domain stays at GoDaddy; only DNS changes. Host the site on Vercel (free tier is fine and supports the API route):

1. Push this folder to a GitHub repo, then import it at [vercel.com/new](https://vercel.com/new). Framework auto-detects as Next.js — no config needed.
2. In Vercel → Project → Settings → Environment Variables, add `RESEND_API_KEY` (and the two optional ones).
3. In Vercel → Project → Settings → Domains, add `magnihire.com` and `www.magnihire.com`. Vercel shows the exact DNS records it wants.
4. In GoDaddy → My Products → magnihire.com → **DNS**:
   - Edit the apex `A` record (`@`) → point to Vercel's IP (currently `76.76.21.21`; use whatever Vercel displays).
   - Edit/add the `www` `CNAME` → `cname.vercel-dns.com`.
   - Delete the old GoDaddy Websites + Marketing records if present.
5. Back in Vercel, set the preferred domain (apex or www) — the other 301-redirects automatically. SSL is provisioned automatically.
6. After it's live, submit `https://magnihire.com/sitemap.xml`… or simply the domain, in Google Search Console.

DNS propagation takes minutes to a few hours. The old GoDaddy site keeps serving until the records flip, so there's no downtime window to plan around.

## Editing content

All copy and list data live in `data/site.ts` (client types, roles, services, process steps, testimonials, markets, contact details) — edit there, not in components.

- **Testimonials are placeholders** — swap in real quotes in `data/site.ts`, or set `showTestimonials = false` to hide the section.
- **Future "Current Openings" section** slots between Roles and Employer Services on the homepage (`app/page.tsx`) — add its data to `data/site.ts` the same way, plus a nav item in `components/Nav.tsx`.
- **Images**: brand assets in `public/assets/`, stock photos self-hosted in `public/images/` (downloaded from the Unsplash URLs in the design references — replace with client photography when available). Ask the client for vector logo originals (SVG) for extra sharpness.
- **Candidate resume upload** isn't in the design yet; the form card in `components/contact/ContactForm.tsx` has room for a file field when needed.
