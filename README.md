# Web Word Studio (`webwordstudio.com`)

Production-ready multi-page digital agency website built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Design & Architecture

- **Alternating Editorial Rhythm:** High-contrast `#0A0D14` dark sections with subtle `#1E3A8A` Royal Blue and `#F97316` ambient radial glows, alternating with crisp `#FFFFFF` light canvases and `#F3F4F6` neutral surfaces.
- **Typography:** Google Font `Inter` (`300`–`800`) with tight `-0.03em` tracking on display headings.
- **Lead Funnel:** All conversion CTAs route to the split-screen `/quote` proposal intake workflow with `?service=<slug>` pre-selection (zero public email addresses or phone numbers exposed).

## Routes

- `/` — Editorial homepage (Hero + Marquee + 4 Stats, "0 to 1" vs "Scale & Grow" Split Cards, 7-Service Grid, WWS Growth System Framework, Culture & UK/UAE Focus, Work Preview, Testimonials, Closing CTA)
- `/services` — All 7 specialized divisions across `#fixed` and `#retainers` scopes with transparent pricing and `Request Quote` links
- `/work` — Filterable case study showcase (`All`, `Paid Ads`, `UI/UX`, `Custom Dev`, `Payments`)
- `/about` — Agency story, 5 core capabilities, UK & UAE regional focus, and role-based specialist team cards
- `/insights` — Filterable editorial resources (`Strategy`, `Paid Ads`, `Design`, `Engineering`, `Payments`)
- `/quote` — Split-layout proposal intake form with client-side confirmation state

## Local Development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.
