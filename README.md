# Web World Studio (`www.webworldstudio.com`)

Production-ready dark editorial agency platform built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Core Routes

- **`/`** — Full-viewport looping video hero, studio positioning statement, filterable Projects / Portfolio (`All`, `E-Commerce`, `Paid Media`, `Web Engineering`), interactive 5-pillar capabilities switcher, animated metrics & stack marquee, 4-step process, Launch Price teaser, Why Brands Trust Web World Studio + FAQ accordion, insights preview, and pre-footer CTA.
- **`/services`** — Complete categorized catalog of **31 Launch price services** (`PKR / USD`) + **5 Custom quote services**, starter stacks, dual-currency switcher, and `+ Add to cart` flow.
- **`/cart`** — Shopping Cart & Order Checkout preserving the Products → Add to Cart → Order flow, displaying JazzCash, JS Bank, Zindigi by JS, Bank Transfer/IBAN, Wise, Payoneer, and 50/50 milestone terms.
- **`/quote`** — Separate multi-select Custom Quote builder listing all products and services so clients can select multiple scopes, share project details, and submit custom proposals.
- **`/work`** — Flagship Projects & Portfolio with browser UI preview frames, category filters, Challenge → Solution breakdown, deliverables, live links, and case study modal.
- **`/capabilities`** — Deep-dive 5-pillar breakdown linked directly to service categories.
- **`/about`** — Team Overview, Founder spotlight (Abdul Rehman), Core Leadership Team (with portraits in `public/images/team/`), Wah Cantt / Islamabad HQ & 24/7 global operations.
- **`/insights` & `/insights/[slug]`** — Editorial articles and playbooks.
- **`/contact`** — Direct contact details (`wws.webworldstudio@gmail.com`, `+92 316 5384848`, Wah Cantt address, hours, socials) and Web3Forms inquiry form.
- **Policy Pages:** `/privacy-policy`, `/terms`, `/refund-policy`, `/cookie-policy`.
- **SEO & Feeds:** `robots.txt` (`/robots.txt`), `sitemap.xml` (`/sitemap.xml`), custom SVG icon, and OpenGraph image card.

## Environment Variables (`.env.local` / Hosting Dashboard)

Copy `.env.example` to `.env.local` (or add in your Vercel Project Settings → Environment Variables):

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
GA4_ID=G-XXXXXXXXXX
META_PIXEL_ID=123456789012345
NEXT_PUBLIC_SITE_URL=https://www.webworldstudio.com
```

- **Forms:** Connected to Web3Forms (`https://api.web3forms.com/submit`) on `/contact`, `/quote`, and `/cart` checkout with spam honeypot protection and clean loading/success/error states (notification target: `wws.webworldstudio@gmail.com`).
- **Analytics:** Google Analytics 4 (`GA4_ID`) and Meta Pixel (`META_PIXEL_ID`) inject automatically only when configured—safe to leave blank before going live.
