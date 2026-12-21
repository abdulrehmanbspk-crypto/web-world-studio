# Web World Studio

Production multi-page agency & software-house website built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **lucide-react**, configured for **Vercel** deployment via GitHub.

## Routes

- `/` — Home (Hero, Software House & Paid Media Stack Card, Trust Bar, Top 6 Divisions Overview, Mid-Page WebGL LeanStrip, 5-Step Process)
- `/services` — Interactive WebGL ArcGallery + Search & Category Tabs across all **12 Divisions** and **138 Capabilities**
- `/work` — Case Studies `CS-01` to `CS-04` (`Kreative.pk`, International E-Commerce & Payment Gateways, China Sourcing & Private Label, AI & SaaS Workflow Automation)
- `/pricing` — 25% Below Market Rates Comparison Table
- `/about` — Header WebGL LeanStrip, Biggest Flagship Projects, 6-Partner Leadership & Specialist Delivery Pods (US, Canada, Malaysia, Japan, Pakistan, India), and Web3Forms Contact Form (`#contact`)

## Local Development

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Environment Variables (Vercel & Local)

Copy `.env.example` to `.env.local` for local testing and add these in **Vercel → Project Settings → Environment Variables**:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_actual_access_key
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
```

## Vercel + GitHub Deployment

1. Push to GitHub (`main` branch).
2. Connect the repository in **Vercel** (`Framework Preset: Next.js`, default build command `npm run build`).
3. Set `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables and trigger deployment.
