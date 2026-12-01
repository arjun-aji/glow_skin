# Dr Sethu's Glow Skin Clinic Website

A modern, minimal website for Dr Sethu's Glow Skin Clinic (Skin | Hair | Wellness), built with Astro. It has a soft neumorphic design, smooth text animations and scroll-triggered tile animations.

## Features
- Neumorphic UI with a warm ivory, gold and dark brown palette
- Smooth text reveals and scroll animations on every card and tile (GSAP + ScrollTrigger)
- Sections: Hero, Why Glow Skin, Clinic Gallery, Treatments, Meet Dr. Sethu, How It Works, CTA and Footer
- Fully responsive, from mobile to desktop
- Respects `prefers-reduced-motion`
- SEO-ready, with meta tags, Open Graph and LocalBusiness structured data
- Content kept in `src/data`, so it is easy to edit

## Tech Stack
- Astro and TypeScript
- Plain CSS with custom properties
- GSAP and ScrollTrigger
- Fontsource: Playfair Display and Montserrat

## Getting Started
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Project Structure
```text
src/
  components/   UI sections (Hero, Treatments, Footer, etc.)
  data/         Editable content (treatments, steps, site details)
  layouts/      Base layout
  pages/        Site pages
  styles/       Global styles and design tokens
```

## Editing Content
Update the clinic details, treatments and text in `src/data/`. Replace the placeholder phone, address, email and hours in `src/data/site.ts`.

## Design
Neumorphic design with a gold accent. Brand fonts are Playfair Display (headings) and Montserrat (body).

## Credits
Designed and developed by Arjun.
# glow_skin
