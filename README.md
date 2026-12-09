# Serendib Palm Residency — Kandy Boutique Hotel Showcase

🌐 **Live Site:** https://serendib-palm-kandy.netlify.app

---

## What Is This?

**Serendib Palm Residency** is a modern, mobile-first, scroll-driven showcase website built for a fictional 3-star boutique hotel in Kandy, Sri Lanka.

I built this as a real-world hospitality demo for Sri Lankan 2-star to 4-star hotels and guesthouses that don't have a website yet. The goal was to show how a local hotel can feel like a modern boutique brand on both phones and desktops, while keeping hosting completely free and static on Netlify and making it fast to rebrand for any real client.

## Key Features

- **Dimensional 3D Layered Hero:** Built with unstacked visual planes — misty Kandy mountains in the background, modern geometric display typography in the middle, and a true alpha-transparent cutout of the 3-storey hotel and palms in the foreground. As you scroll, the headline glides behind the roofline with independent parallax depth.
- **Direct WhatsApp Booking Flow:** Integrated check-in, check-out, and guest selector that validates dates and opens a pre-filled WhatsApp enquiry directly to the hotel's front desk.
- **Interactive 3D Depth Rooms Showcase:** 5 room categories (Standard Garden, Deluxe Hill, Superior Balcony, Family Palm Suite, and Executive Kandyan Suite) with LKR rates, multi-angle room photo switching, subtle desktop depth tilt, and full-details modal.
- **Taste of Ceylon Dining:** Opposing scroll-parallax photography for Sri Lankan clay-pot rice & curry, sizzling kottu, and open-verandah dining, plus an expandable sample menu with LKR pricing and dietary tags (Vegetarian, Vegan, Halal, Jain).
- **Explore Kandy & Gallery:** Local experiences (Temple of the Tooth, Ceylon Tea Estates, Blue Hill-Country Train), nearby landmark travel-time chips, verified guest reviews, and a full-screen swipe/zoom Lightbox.
- **Guest Essentials & Click-to-Zoom Map:** Scannable FAQs, fixed-rate airport/station transfer tariffs in LKR, click-to-interact Google Maps embed (so scrolling never gets hijacked), and a Netlify Forms enquiry form.
- **English / Sinhala (`EN / සිං`) Toggle:** Full bilingual UI support with `react-i18next` and `Noto Sans Sinhala`.
- **Single-File Rebranding:** All hotel copy, LKR rates, rooms, contact info, and coordinates live in `src/config/hotel.config.ts`.

## Tech Stack

- **Vite + React 19 + TypeScript (strict)**
- **Tailwind CSS 3.4** (`Plus Jakarta Sans`, `Inter`, `Noto Sans Sinhala`)
- **GSAP + ScrollTrigger** & **Lenis** smooth scrolling
- **Framer Motion** (modals, lightbox, transitions)
- **Lucide React** icons & **react-i18next** (EN / සිං)
- **Netlify Static Hosting + Netlify Forms** (zero backend or database required)

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint & typecheck:

```bash
npm run typecheck
npm run lint
```

## How to Rebrand for a New Hotel Client

1. **Edit `src/config/hotel.config.ts`** — update the hotel name, phone/WhatsApp number (`947XXXXXXXX`), address, coordinates, room names, LKR rates, dining menu, and FAQs.
2. **Swap photos in `public/images/`** — see [IMAGES.md](./IMAGES.md) for exact filenames and photography prompts.
3. **Deploy to Netlify** — `netlify.toml` and `public/_redirects` are pre-configured for static SPA hosting and Netlify Forms.
