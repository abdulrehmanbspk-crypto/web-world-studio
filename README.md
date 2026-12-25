# Web World Studio (`webworldstudio.com`)

Dark editorial agency website built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Pages & Features

- **`/`** — Full-viewport looping video hero with showreel modal, editorial positioning statement, asymmetrical case-study grid with hover-to-play video previews, interactive 5-pillar capabilities switcher, animated metrics & tech stack marquee, process steps, Launch Price teaser, testimonials, FAQ accordion, insights preview, and magnetic pre-footer CTA.
- **`/services`** — Full categorized catalog of all **31 Launch price services** (PKR / USD) + **5 Custom quote services**, starter bundles, search & category filters, currency toggle (`PKR / USD`, `PKR`, `USD`), persistent **Add-to-Cart** & slide-over Quote Drawer, and an interactive end-of-page **Quote & Work Guidance Builder** (`#quote-builder`) with recommended add-ons, client prep checklist, market/stage roadmap, and Email / WhatsApp / Copy Brief dispatch.
- **`/work`** — Filterable showcase gallery with Case Study detail modal and quick-add matching services.
- **`/capabilities`** — Deep-dive 5-pillar overview linked directly to service categories.
- **`/about`** — Studio story, operating principles, metrics, and global hubs (London, Dubai, US, Islamabad).
- **`/insights` & `/insights/[slug]`** — Static editorial article index and full article reader.
- **`/contact`** — Project inquiry form automatically synced with the user's quote cart.
- **`/privacy` & `/terms`** — Legal pages.

## Local Development

```bash
npm install
npm run dev
```

## Deploying to Vercel (GitHub Connected)

1. Push this repository to GitHub and import it in Vercel (Next.js is auto-detected).
2. Connect your custom domain (`webworldstudio.com`) in **Vercel → Settings → Domains**.
3. Update `BRAND.whatsappNumber` in `src/data/studio.ts` with your live business WhatsApp number.
4. *(Optional — Automated Email Dispatch)* Add these environment variables in **Vercel → Settings → Environment Variables** to deliver `/api/contact` and `/api/newsletter` submissions directly to your inbox via [Resend](https://resend.com):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (defaults to `hello@webworldstudio.com`)
   - `CONTACT_FROM_EMAIL` (verified sender address on Resend)

Without `RESEND_API_KEY`, forms still validate cleanly and provide instant **Email Brief**, **WhatsApp**, and **Copy Brief** dispatch buttons so leads are never lost.

## Updating Media or Prices

- All stock image & MP4 video URLs live in `src/data/media.ts`.
- All services, Launch prices (PKR / USD), pass-through fee flags, and Work Guidance checklists live in `src/data/services.ts`.
