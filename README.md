# 🔥 Grill District

> A premium urban gourmet burger brand website — bold, edgy, and built for the modern digital generation.

## Overview

Grill District is a fully responsive, dark-mode, neon-glassmorphism restaurant website built with Next.js 14, Tailwind CSS, and cutting-edge UI/UX principles. Designed to drive online orders, increase in-store visits, and maximize brand engagement.

## Features

- **11 Fully Built Sections**: Announcement bar, navbar, hero, menu, why us (bento grid), combo deals, testimonials marquee, delivery experience, gallery with lightbox, order form, contact & footer
- **Accessibility First**: WCAG-compliant, skip-to-content, ARIA labels, keyboard nav, reduced-motion support, semantic HTML
- **Dark Neon UI**: Glassmorphism cards, neon glow effects, brand gradient (orange → red)
- **Interactive**: Filter menu by category, combo deal picker, order form with validation, gallery lightbox
- **Mobile First**: Responsive across all devices, touch-friendly, full-screen mobile menu
- **Performance**: Image lazy loading, Next.js Image optimization, font preloading, semantic structure for SEO

## Tech Stack

| Tech | Usage |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Google Fonts | Bebas Neue, Oswald, Inter |

## Getting Started

```bash
# 1. Unzip and enter the directory
unzip grill-district.zip && cd grill-district

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## No Environment Variables Required

This is a static marketing/restaurant website. No database, auth, or API keys are needed. All data is in `lib/data.ts`.

## Customization

| What | Where |
|---|---|
| Restaurant info, hours, address | `components/sections/ContactSection.tsx` |
| Menu items | `lib/data.ts` → `burgers` |
| Combo deals | `lib/data.ts` → `combos` |
| Testimonials | `lib/data.ts` → `testimonials` |
| Gallery images | `lib/data.ts` → `galleryItems` |
| Brand colors | `tailwind.config.ts` → `colors.brand` |
| Fonts | `app/globals.css` + `app/layout.tsx` |
| Announcement bar | `components/sections/AnnouncementBar.tsx` |

## Deployment

Deploy to Vercel in one click:

```bash
npm run build   # verify build passes
# Then push to GitHub and connect to Vercel
```

No environment variables needed in Vercel dashboard.

## Project Structure

```
grill-district/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Main page, assembles all sections
│   └── globals.css         # Global styles, animations, utilities
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky frosted-glass navbar + mobile menu
│   │   └── Footer.tsx      # Footer with newsletter, links, socials
│   └── sections/
│       ├── AnnouncementBar.tsx    # Scrolling deals marquee
│       ├── HeroSection.tsx        # Split-screen hero with floating cards
│       ├── MenuSection.tsx        # Filtered burger card grid
│       ├── WhyUsSection.tsx       # Asymmetric bento grid with counters
│       ├── ComboSection.tsx       # Interactive combo pricing cards
│       ├── TestimonialsSection.tsx # Auto-scroll review marquee
│       ├── DeliverySection.tsx    # App mockup + feature cards
│       ├── GallerySection.tsx     # Masonry gallery with lightbox
│       ├── OrderSection.tsx       # Accessible order form with validation
│       └── ContactSection.tsx     # Map, hours, contact, socials
├── lib/
│   ├── data.ts             # All static data (menu, combos, reviews, gallery)
│   └── utils.ts            # cn() utility
├── types/
│   └── index.ts            # TypeScript interfaces
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

Built with ❤️ and 🔥 by Grill District.
