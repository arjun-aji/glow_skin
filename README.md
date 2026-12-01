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

## Performance
- **Device-Aware Tiers (`src/scripts/perf.ts`)**: Detects `perf-low` vs `perf-high` once before first paint (`hardwareConcurrency <= 4`, `deviceMemory <= 4`, `saveData`, `2g`/`3g`, or narrow high-DPR low-core devices) and applies the class on `<html>`.
  - `perf-high`: Full travel (`44px`), `0.1s` stagger, subtle `0.97 -> 1` card scale, `scrub` image parallax inside overflow-hidden frames, and ambient hero float (paused automatically when off-screen or when the tab is hidden).
  - `perf-low`: Shorter `20px` travel, faster `0.55s` reveals (`0.05s` stagger), static shadows, and zero scrub parallax or infinite float loops.
  - `prefers-reduced-motion`: Disables all motion and renders every element immediately.
- **Adding Animated Sections Cheaply**:
  - Animate only `transform` (`x`, `y`, `scale`) and `opacity` — never `box-shadow`, `filter`, or layout properties.
  - Mark section headers with `data-animate-header` and opt elements in using `data-reveal="line"` (accent rules), `data-reveal="text"` (headings; words split and automatically revert after reveal), and `data-reveal="fade"` (eyebrow labels, paragraphs, buttons).
  - Mark cards/tiles with `class="neu neu-reveal" data-reveal="card"` so `ScrollTrigger.batch()` staggers them (`once: true`) and reveals the `::before` shadow layer via `opacity`.
  - Add `content-visibility: auto` and `contain-intrinsic-size` on long lower sections that do not use scrubbed parallax.

## Credits
Designed and developed by Arjun.
# glow_skin
