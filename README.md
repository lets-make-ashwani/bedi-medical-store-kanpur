# Bedi Medical Store — UP FSDA Compliance & Stock Portal (Kanpur)

A React.js + Vite web portal built for **Bedi Medical Store** (7/199, Khalasi Line, Swaroop Nagar, Opposite L.L.R. / Hallet Hospital, Kanpur, UP — 208001) to comply with **UP FSDA Circular `FSDA/OC/2026-27/3208`** and **CDSCO Pharmacovigilance QR** norms.

## Features
- **Public Store & Licence Profile:** Displays store address, opening hours, contact details, Drug Licence (Form 20 / Form 21), and Registered Pharmacist details & photo.
- **Weekly Medicine Stock Directory:** Searchable/filterable inventory table with Schedule H / H1 / OTC badges and toggleable **Hospital PTR / PTC (MRP)** disclosure columns.
- **Counter QR Standee Generator:** Print-ready (`A4 / A5`) standee with a live scannable QR code for your deployed URL plus the National Pharmacovigilance ADR Helpline (`1800-180-3024`).
- **Owner Setup & CSV Upload:** Upload weekly stock `.csv` exports (from Marg, Vyapar, Tally, or Excel) and update licence/pharmacist details directly in the browser or export a JSON backup.

## Run Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
Option 1 — Vercel CLI:
```bash
npm run build
npx vercel --prod
```

Option 2 — GitHub + Vercel Dashboard:
1. Push `bedi-medical-store-kanpur` to GitHub.
2. Import the repository on Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Deploy — `vercel.json` is already included for SPA routing.
