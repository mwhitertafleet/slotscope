# SlotScope — Slot Machine RTP Intelligence Platform

> **Public data intelligence — not a gambling service. Must be 21+.**

SlotScope is a full-stack Next.js web application that aggregates and presents publicly available slot machine RTP (Return to Player) data from state gaming regulatory bodies in Arizona, Nevada, and New Jersey. It includes a community observation layer for crowdsourced player data.

---

## Features

- **Casino Directory** — Browse licensed casinos across AZ, NV, and NJ with machine counts and regulator info
- **Slot Machine RTP Lookup** — 8 manufacturers, 100+ game titles, 18-month trend charts, denomination-adjusted RTPs
- **Analytics Dashboard** — State comparisons, manufacturer rankings, volatility distributions, top/bottom performers
- **Community Data** — Anonymous player-submitted session observations
- **Full Compliance** — Age gate (21+), persistent disclaimer banner, responsible gaming resources, Terms of Service

---

## Data Sources

| Source | Coverage | URL |
|--------|----------|-----|
| Nevada Gaming Control Board (NGCB) | NV statewide slot reports | gaming.nv.gov |
| NJ Division of Gaming Enforcement (DGE) | NJ Atlantic City reports | nj.gov/oag/ge |
| Arizona Department of Gaming (ADG) | AZ tribal gaming data | azgaming.gov |
| Manufacturer PAR Sheets | Base RTP by game title | Various |
| Community Submissions | Player session observations | Platform |

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI:** React 18, custom CSS variables (dark casino theme)
- **Charts:** Recharts 2.x (AreaChart, LineChart, BarChart)
- **Fonts:** Barlow, Barlow Condensed, JetBrains Mono (Google Fonts)
- **Deployment:** Vercel (zero-config)

---

## Project Structure

```
slotscope/
├── app/
│   ├── layout.js          # Root layout with metadata + fonts
│   ├── page.js            # Entry point
│   └── globals.css        # Dark casino theme CSS variables
├── components/
│   ├── SlotScopeApp.jsx   # Main app: all pages + navigation
│   └── ui.jsx             # Shared UI components (Card, Button, etc.)
├── lib/
│   └── data.js            # All casino + slot machine data
├── public/                # Static assets
├── .gitignore
├── next.config.js
├── package.json
└── README.md
```

---

## Deploy to Vercel (5 steps)

### Step 1 — Install dependencies locally (verify it builds)

```bash
cd slotscope
npm install
npm run dev
# Open http://localhost:3000 to preview
```

### Step 2 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in
2. Click **New repository** (+ icon, top right)
3. Name it `slotscope` (or whatever you like)
4. Set to **Private** (recommended) or Public
5. Click **Create repository**

### Step 3 — Push your code to GitHub

In your terminal, from the `slotscope/` folder:

```bash
git init
git add .
git commit -m "Initial SlotScope build"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/slotscope.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 4 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub login for easiest setup)
2. Click **Add New → Project**
3. Find your `slotscope` repo and click **Import**
4. Vercel auto-detects Next.js — **no configuration needed**
5. Click **Deploy**

Vercel will build and deploy in ~60 seconds. You'll get a live URL like `slotscope.vercel.app`.

### Step 5 — (Optional) Add a custom domain

1. In your Vercel project dashboard → **Settings → Domains**
2. Add your domain (e.g. `slotscope.io`) and follow the DNS instructions

---

## Local Development

```bash
npm install      # Install dependencies
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Build for production
npm run start    # Start production server locally
```

---

## Compliance Notes

This platform is designed with full gambling-related compliance:

- ✅ **Age gate** — 21+ verification with mandatory checkbox before any content
- ✅ **Persistent disclaimer banner** — Always visible, non-dismissible
- ✅ **NCPG helpline** — 1-800-522-4700 displayed in age gate, banner, and Terms
- ✅ **State helplines** — AZ (800) NEXT-STEP, NV problemgambling.nv.gov, NJ 1-800-GAMBLER
- ✅ **Not-a-gambling-service messaging** — Repeated throughout
- ✅ **Full Terms of Service** — 10 sections covering all required disclosures
- ✅ **Community submission disclaimer** — 21+ confirmation + accuracy attestation

---

## Disclaimer

SlotScope is a public data intelligence platform. It does not offer gambling services, accept wagers, or facilitate betting of any kind. All data is aggregated from publicly available state gaming regulatory reports for informational purposes only. Past RTP data does not predict future machine performance.

**Problem gambling helpline: 1-800-522-4700 (24/7, free, confidential)**
