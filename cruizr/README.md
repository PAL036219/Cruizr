# CRUIZR — Landing Page Website

High-converting marketing landing page for **CRUIZR**, India's motorcycle group-riding app (*"Never cruise alone."*).

- **Android (live):** [Google Play](https://play.google.com/store/apps/details?id=com.cruizr.app)
- **iOS:** In development (*coming soon*)

---

## Tech Stack

- **Framework:** React 19 + Vite 8 + TypeScript + TanStack Start (SSR-ready, Nitro/Vercel)
- **Styling:** Tailwind CSS v4 (`#F3F4FF` lavender background, `#FFFFFF` rounded cards, `#111111` ink/pill buttons, `#FF6A00` orange accent, `#DC2626` SOS red)
- **Typography:** Playfair Display (serif headlines) + Inter (UI/body)
- **Motion:** Framer Motion (scroll fade/slide-in, phone hover tilt)

---

## Run Locally

```bash
cd cruizr
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Build & Deploy on Vercel

```bash
cd cruizr
npm run build
```

This generates the sitemap and builds both the client and Nitro Vercel SSR bundles into `.vercel/output`. Deploy directly by connecting the repo to Vercel (build command: `npm run build`) or running:

```bash
npx nitro deploy --prebuilt
```

---

## New Assets Used (All Screens Live — No Placeholders)

| Section | Asset Used |
| --- | --- |
| Hero tilted phone | `src/assets/01-home-screen.png` |
| Watch the film modal | `src/assets/hero-video.mp4` |
| Talk With ZERO Signal | `src/assets/02-intercom-panel.png` |
| See Every Rider LIVE | `src/assets/03-live-gps-panel.png` |
| Crash? Help Is Coming (SOS) | `src/assets/04-sos-panel.png` |
| Leader Bhai Daily Challenge | `src/assets/05-leader-bhai-panel.png` |
| Find Your People (Clubs) | `src/assets/06-clubs-panel.png` |
| Your Roads Turn ORANGE (My Riding Map) | `src/assets/07-orange-map-panel.png` |
| My Garage (Service, PUC, RC, Insurance) | `src/assets/08-garage-panel.png` |

Also note: the **Clubs** WhatsApp CTA currently links to `https://api.whatsapp.com/send?text=...` so no placeholder phone number is exposed. Add your official WhatsApp number (`https://wa.me/91XXXXXXXXXX?text=...`) in `src/routes/index.tsx` when ready.
