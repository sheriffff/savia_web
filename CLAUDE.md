# savIA Web

## Quick Start
```bash
npm run dev    # Dev server
npm run build  # Production build
```

## Architecture
- **Framework:** Vue 3 (Composition API) + Vite 7
- **Styling:** Tailwind CSS v4 (CSS-first config in `src/style.css` under `@theme`)
- **Routing:** Vue Router 4 (`src/router/index.js`)
- **Blog:** Markdown files in `src/content/blog/`, indexed in `posts.js`, rendered with `marked`
- **Animations:** Custom `v-animate` directive (Intersection Observer based) in `src/directives/scrollAnimate.js`

## Pages
| Route | View | Description |
|-------|------|-------------|
| `/` | HomeView | Hero, problem stats, services preview, trust logos, CTA |
| `/servicios` | ServiciosView | Service details, advantages, process timeline |
| `/casos-de-exito` | CasosExitoView | Case studies, industries, client logos |
| `/nosotros` | NosotrosView | Team bios (Manuel, Jefferson), CV download |
| `/formacion` | FormacionView | Training stats, teaching experience, areas |
| `/ecosistema-tecnico` | EcosistemaView | Tech stack by category |
| `/blog` | BlogView | Blog post listing |
| `/blog/:slug` | BlogPostView | Individual post (markdown rendered) |
| `/contacto` | ContactoView | WhatsApp, phone, email CTAs |

## Style System — How to Change the Look

All design tokens live in `src/style.css` under `@theme`. Changes here propagate to all Tailwind utilities.

### Changing Colors
```css
@theme {
  --color-primary: #1A5632;       /* Main brand green — used everywhere */
  --color-primary-light: #2E7D4F; /* Hover states, secondary accents */
  --color-primary-dark: #0E3B1F;  /* Footer bg, strong accents */
  --color-cream: #FAF6F0;         /* Main background */
  --color-warm: #F0E8DB;          /* Cards, borders, subtle sections */
  --color-text: #1A1A1A;          /* Body text */
  --color-text-light: #5A5A4F;    /* Secondary text */
}
```

### Changing Fonts
1. Update the Google Fonts `<link>` in `index.html`
2. Update `@theme` in `src/style.css`:
```css
@theme {
  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Inter', sans-serif;
  --font-sans: 'Inter', sans-serif;  /* Tailwind's default sans */
}
```
Headings use `font-heading` class. Body inherits `font-sans`.

### Changing Tone
- **More corporate:** Increase section padding, reduce animation delays, use `font-weight: 400` on headings
- **More startup/bold:** Add gradient backgrounds, increase CTA button size, use bolder heading weights
- **More minimal:** Remove organic blob decorations from HomeView hero, reduce border-radius values

### Animations
- Controlled by `v-animate` directive — elements fade-in + slide-up on scroll
- Delays via `v-animate="{ delay: '0.2s' }"`
- CSS classes: `.scroll-hidden` → `.scroll-visible` (defined in `style.css`)
- Page transitions: `.page-enter-active` / `.page-leave-active` in `style.css`

## Adding a Blog Post
1. Create `src/content/blog/your-slug.md` with YAML frontmatter (`title`, `date`, `excerpt`)
2. Add an entry to `src/content/blog/posts.js`

## Contact Info
Update in these files when contact details change:
- `src/views/ContactoView.vue`
- `src/views/HomeView.vue` (CTA section)
- `src/components/FooterSection.vue`

## Brand
- Name: **savIA** (lowercase "sav", uppercase "IA")
- Tagline: "Sembramos inteligencia, cosechamos valor"
- Logo: `public/logo-savia.svg` (tree + circuit nodes SVG)
- Favicon: `public/favicon.svg`
- Team photos: `public/images/team/`
- CV: `public/docs/CV_MLS_EN.pdf`
