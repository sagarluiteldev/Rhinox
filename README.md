# RhinoxLabs

Website for **RhinoxLabs**, a creative technology and digital product design studio based in Kathmandu, Nepal (`https://rhinoxlabs.com`).

## Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Motion**: GSAP (`ScrollTrigger`) + Lenis smooth scrolling
- **Styling**: Modular CSS architecture (`variables`, `base`, `layout`, `components`, `sections`, `subpages`, `responsive`)

## Scripts

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Type-check with tsc -b and build dist/
npm run preview  # Preview production build locally
```

## Project Structure

```text
public/
  favicon.svg              # Rounded SVG favicon with layered amber-orange gradient
  assets/
    backgrounds/           # Section/card background textures & stats video
    blog/                  # Journal article covers & detail artwork
    brand/                 # Brand marks, favicon PNG, seal, banner, UI icons
    contact/               # Contact page visual
    hero/                  # Hero inline pill imagery
    services/              # Service preview mockups
    tech/                  # Tech stack marquee SVGs
    testimonials/          # Client testimonial visuals
    tools/                 # Daily stack tool icons
    works/                 # Portfolio case-study assets
src/
  components/              # Shared cards, common UI primitives, and layout chrome
  data/                    # Domain-split content modules (about, blog, faq, legal, services, site, testimonials, works)
  hooks/                   # Custom React hooks (GSAP + Lenis scroll animations)
  pages/                   # Top-level route views
  sections/                # Homepage & shared page sections
  styles/                  # Modular CSS tokens, base rules, layout, components, sections, and responsive overrides
  types/                   # TypeScript interfaces matching src/data/
  utils/                   # Client-side router and asset path helper
```
