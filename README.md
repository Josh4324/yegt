# YEGT Africa Website

Official website for the **Association for Youth Empowerment and Governance
Transformation (YEGT Africa)** — a youth-led, non-partisan, Pan-African movement.

Built per `YEGT_Africa_Website_PRD.docx` (v1.0).

> _Empowering Youth. Transforming Governance. Building Africa._

## Tech stack

- **Next.js 16** (App Router) + **React 19** — SSR/SSG for strong SEO & performance
- **TypeScript**
- **Tailwind CSS v4** — design tokens defined in `src/app/globals.css`
- Brand fonts: **Poppins** (display) + **Inter** (body) via `next/font`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages (PRD §6)

| Route | Description |
| --- | --- |
| `/` | Home — hero, who we are, focus areas, impact, news, CTAs |
| `/about` | Story, vision & mission, core values, team & board, governance |
| `/our-work` | Focus areas, programs, impact |
| `/our-work/[slug]` | The six focus-area detail pages |
| `/get-involved` | Member / Partner / Volunteer / Donate hub |
| `/get-involved/member` | Membership benefits + application form |
| `/get-involved/partner` | Partnership tiers + inquiry form |
| `/get-involved/volunteer` | Open roles + volunteer form |
| `/get-involved/donate` | Interactive donation widget |
| `/news` | Filterable & searchable news listing |
| `/news/[slug]` | Article page with share buttons + related |
| `/events` | Upcoming & past events |
| `/resources` | Downloadable reports & toolkits |
| `/contact` | Contact form, details, map, FAQ |
| `/privacy` | Privacy policy (NDPA / GDPR) |

## Key features

- **Responsive, mobile-first** — sticky nav with persistent "Join the Movement"
  CTA and a hamburger menu below 1024px (FR-01/02/03).
- **Forms** — membership, contact, partner, volunteer, donate & newsletter, all
  posting to `/api/submit` with validation and a honeypot anti-spam field
  (FR-04/05/06/07).
- **SEO** — per-page metadata, Open Graph, JSON-LD (Organization & NewsArticle),
  `sitemap.xml` and `robots.txt` (FR-12).
- **Accessibility** — semantic HTML, skip link, ARIA labels, keyboard-navigable,
  `prefers-reduced-motion` support.
- **GDPR cookie consent** banner with granular controls (FR-17).
- **Branded 404** page (FR-18).
- Scroll-reveal animations, animated impact counters, hover micro-interactions.

## Content

Site content lives in [`src/lib/site.ts`](src/lib/site.ts) as a lightweight
stand-in for the CMS specified in the PRD (Sanity/Strapi/headless WordPress).

## Assets

- `public/logo.png` — official YEGT Africa logo (supplied).
- `public/africa.png` — white Africa silhouette used in the hero. Derived from
  "Black png map of Africa" (Wikimedia Commons, **CC0 / public domain** — no
  attribution required), recoloured to white with a transparent background.

## Production TODO (deferred per PRD scope & open questions)

- Wire `/api/submit` to a datastore + transactional email (Brevo / Mailchimp).
- Integrate payment gateways (Paystack / Flutterwave / Stripe) on the donate flow.
- Connect a headless CMS for News, Events, Programs & Resources.
- Add Google Analytics 4 / Plausible and reCAPTCHA v3.
- Replace placeholder imagery with authentic photography of African youth.
- Confirm brand hex values, fonts & impact statistics against the official brand guide.
