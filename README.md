# Mall of America — Interactive Sales Deck

A world-class, fully interactive browser-based sales deck for Mall of America — built for prospective retail tenants, brand sponsors, and event partners. Designed to replace fragmented pitch decks, YouTube videos, and static PDFs with a single, self-contained cinematic experience.

---

## Live Demo

> Deploy to Vercel or Netlify for a live URL. See deployment instructions below.

---

## What This Is

This is a **purpose-built interactive sales tool**, not a website or slide deck. It functions like a Digideck — a self-guided, non-linear exploration of MOA's commercial opportunity — with the visual polish of a luxury brand and the interactivity of a modern web experience.

**Primary audiences:**
- Prospective retail tenants (luxury flagships, inline stores, pop-ups)
- Corporate sponsors and brand partners
- Event promoters, producers, and venue bookers

**Business objectives every section serves:**
- Drive retail leasing deals (luxury, mid-tier, flagship, pop-up)
- Drive sponsorship and brand partnership deals
- Drive event bookings (concerts, activations, corporate events, product launches)

---

## Sections

| # | Section | Purpose |
|---|---|---|
| — | **Splash Screen** | Cinematic 2.4s branded intro with animated rings and progress bar |
| — | **Hero** | Full-bleed opener with parallax background, mega headline, gold shimmer, and dual CTAs |
| 01 | **Overview** | Key stats (40M+ visitors, 520+ stores) + 4-zone image strip |
| 02 | **Retail** | 520+ brands, 3-tier breakdown, brand marquee tickers |
| 03 | **Dining** | F&B as a destination — 50+ restaurants, 25K sqft food hall |
| 04 | **Entertainment** | Tab-switchable attraction showcase (Nickelodeon Universe, SEA LIFE, FlyOver, Crayola) |
| 05 | **Events & Platform** | 4-venue grid, 400+ events/year, 37K sqft convention space |
| 06 | **Leasing Paths** | 3 segmented paths — Pop-Up, Inline, Anchor/Flagship |
| 07 | **Sponsorship** | 3 partnership tiers with key inclusions and audience data |
| 08 | **Contact** | Inquiry type selector + contact form with success state |

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2 | UI component framework |
| Vite | 8.0 | Build tool and dev server |
| Tailwind CSS | 4.2 | Utility-first styling + custom `@theme` variables |
| React Router DOM | 7 | Client-side routing |
| Framer Motion | 12 | Animations, spring physics, scroll-triggered reveals |
| Lenis | 1.3 | Smooth inertial scroll |
| Lucide React | latest | UI icons |
| Google Fonts | — | Cormorant Garamond (display) + Outfit (body) |

---

## Project Structure

```
src/
├── main.jsx                         # App entry point (React root)
├── App.jsx                          # Router shell — single route /  → Deck
├── index.css                        # Tailwind v4 + CSS variables + animations
│
├── data/
│   └── mallData.js                  # All content — single source of truth
│
├── hooks/
│   ├── useActiveSection.js          # IntersectionObserver active section tracker
│   └── useLenis.js                  # Lenis smooth scroll setup
│
├── utils/
│   └── cn.js                        # className utility (filter + join)
│
├── pages/
│   └── Deck.jsx                     # Main orchestrator — all sections + nav + cursor
│
└── components/
    ├── ui/
    │   ├── AnimatedStat.jsx         # Eased counter animation (triggers on viewport entry)
    │   ├── ClipReveal.jsx           # Clip-path directional text reveal
    │   ├── CustomCursor.jsx         # Gold dot + spring-lagged cursor ring
    │   ├── Marquee.jsx              # Infinite scrolling ticker (configurable speed/direction)
    │   ├── RevealBlock.jsx          # Universal fade-up-blur reveal wrapper
    │   ├── SplashScreen.jsx         # 2.4s branded splash with rings + progress bar
    │   ├── SplitText.jsx            # Character-by-character clip reveal
    │   ├── TiltCard.jsx             # 3D mouse-following tilt + glare effect
    │   └── WordReveal.jsx           # Word-by-word animated headline reveal
    ├── layout/
    │   ├── DeckNav.jsx              # Fixed top nav — active section, keyboard nav, scroll blur
    │   └── SectionDots.jsx          # Right-side dot navigation with active pill indicator
    └── sections/
        ├── HeroSection.jsx          # Full-bleed parallax hero with animated stats grid
        ├── OverviewSection.jsx      # Stat grid + 4-zone hover image strip
        ├── RetailSection.jsx        # Tier cards + dual brand marquees
        ├── DiningSection.jsx        # Parallax background + image grid + dining stats
        ├── EntertainmentSection.jsx # Tab-switched attraction showcase
        ├── EventsSection.jsx        # Venue card grid + event platform stats
        ├── LeasingSection.jsx       # 3-tier leasing path cards with featured highlight
        ├── SponsorshipSection.jsx   # 3 sponsorship tiers + audience metrics header
        └── ContactSection.jsx       # Inquiry selector + contact form with success state
```

---

## Data Model

All content lives in `src/data/mallData.js`. Components are purely presentational — they never hardcode copy.

```js
// Core identity
MALL             → name, tagline, hero headline
KEY_STATS        → 40M+ visitors, 520+ stores, 5.6M sqft, 122 countries
DIFFERENTIATORS  → unique MOA advantages

// Section data
RETAIL_TIERS          → Luxury & Flagship, Premium Lifestyle, Pop-Up & Concept
DINING_HIGHLIGHTS     → featured restaurants and food hall details
ENTERTAINMENT_ATTRACTIONS → Nickelodeon Universe, SEA LIFE, FlyOver, Crayola
EVENTS_VENUES         → The Rotunda, Exhibition Center, East Garden, Inline
LEASING_PATHS         → Pop-Up & Kiosk, Inline Retail, Anchor & Flagship
SPONSORSHIP_TIERS     → Presenting Partner, Category Exclusive, Activating Partner
AUDIENCE_DATA         → 40M+ visitors, 60% ages 18–44, $75K+ income, 20% international
NAV_SECTIONS          → 9 chapters for nav + dot tracking
```

To update any content: edit only `mallData.js`. No component changes needed.

---

## UI Primitives

### `AnimatedStat`
Counts from 0 to a target value with quadratic ease-out. Fires once on viewport entry. Accepts `xl / lg / md / sm` size variants, a suffix string, and a label.

### `ClipReveal`
Reveals text by animating `clip-path` inward from a configurable direction (`up / down / left / right`). 1.05s duration, cubic easing `[0.76, 0, 0.24, 1]`.

### `CustomCursor`
Two-layer cursor: a gold dot that follows the mouse directly, and a larger spring-physics ring that lags behind. The ring expands and the dot hides on hover over interactive elements.

### `Marquee`
Duplicates children and animates them in an infinite loop using a CSS `marquee` keyframe. Configurable `speed` (px/sec) and `reverse` direction. Used for brand name tickers.

### `RevealBlock`
Universal scroll-triggered reveal. Animates `opacity`, `translateY`, `blur`, and `scale` simultaneously. Configurable `delay`, `y` offset, and whether to trigger `once` or on every entry.

### `SplashScreen`
2.4s branded intro that blocks the page before dismissing. Layers: expanding radial glow → three pulsing rings → clip-revealed logo text → gold rule → progress bar → location text → four corner brackets. Exits by sliding up.

### `SplitText`
Splits a string into individual characters. Each character animates up from a clip container with a 32ms stagger. Used for display headers that need per-character drama.

### `TiltCard`
Tracks mouse position relative to the card, normalizing it to a −1 → +1 range and mapping it to `rotateX` / `rotateY` via Framer Motion springs. Optional radial `glare` gradient follows the cursor. Perspective is set via `--perspective: 1400px`.

### `WordReveal`
Splits text into words, each animating up with an X-axis rotation. 70ms stagger between words. Used for multi-word cinematic headlines.

---

## Architecture Decisions

### 1. Single Data Source
All copy, stats, tier names, and descriptions live in `mallData.js`. Components import and render — they never own content. Updating the pitch means editing one file.

### 2. Non-Linear Navigation
Standard document scroll (no scroll-snap) so visitors can jump freely. `IntersectionObserver` at a 40% threshold tracks which section is currently dominant and updates both the top nav and right-side dots in real time.

### 3. Scroll-Triggered Animations (Once)
Every section uses Framer Motion's `useInView` with `once: true`. Animations fire exactly once when the element enters the viewport — never replay on scroll-back. Stagger delays create cascading reveals.

### 4. Lenis Smooth Scroll
Initialized in `useLenis.js` with a 1.35s duration and a custom exponential ease. Drives a `requestAnimationFrame` loop so all scroll events feel weighted and inertial without affecting React Router links.

### 5. Luxury Typography System
Two-font system defined in CSS `@theme` (Tailwind v4):
- **Cormorant Garamond** (serif, weight 300) — all display headings. Thin weight at large scale = luxury
- **Outfit** (sans-serif) — all body copy, labels, stats, UI elements

### 6. Cinema Black-Gold Color Palette
Defined as CSS custom properties:
- `--c-void: #000000` — true black backgrounds
- `--c-gold: #C8A454` — warm gold for accents, rules, and CTAs
- `--c-cream: #F0EAE0` — off-white body text
- Film grain overlay and ultra-subtle CRT scan-line texture applied globally for tactility

### 7. Keyboard Navigation
`DeckNav.jsx` listens for `ArrowUp` / `ArrowDown` keys to jump between sections, making the deck navigable without a mouse — useful for presenting on a laptop.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install

```bash
git clone https://github.com/gouravvyas14/MallOfAmerica.git
cd MallOfAmerica
npm install
```

### Development

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173)

### Production Build

```bash
npm run build
npm run preview
```

---

## Deployment

### Vercel (Recommended)

1. Push repo to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Framework preset: **Vite** — no extra config needed
4. Click Deploy

### Netlify

1. Push repo to GitHub
2. Import at [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

### GitHub Pages

Add `base` to `vite.config.js`:
```js
export default defineConfig({
  base: '/MallOfAmerica/',
  plugins: [react(), tailwindcss()],
})
```

Then build and upload `dist/` to your `gh-pages` branch.

---

## Customization

### Update Content
Edit `src/data/mallData.js` only. All stats, names, tier details, and descriptions are centralized there.

### Change Colors
Edit CSS custom properties in `src/index.css` under the `:root` or `@theme` block. The gold (`--c-gold`) and black (`--c-void`) values propagate everywhere.

### Add a Section
1. Create `src/components/sections/NewSection.jsx`
2. Add a section ID entry to `NAV_SECTIONS` in `mallData.js`
3. Import and place it in `src/pages/Deck.jsx`
4. The nav and dot indicators will pick it up automatically

---

## AI Tools Used

| Tool | Usage |
|---|---|
| **Claude Sonnet 4.6** | Architecture, component design, animation logic, data content |
| **Unsplash CDN** | Background imagery (dining, entertainment, events) |
| **Google Fonts** | Typography selection and pairing |

---

## Design References

- **Structure**: Digideck format — non-linear, section-based, self-guided
- **UI polish**: Apple.com, Tesla.com — minimal chrome, confident typography
- **Energy**: Disney/Universal — scale, emotion, aspiration
- **Color palette**: Hermès, Saint Laurent — cinema black, warm gold accents

---

## Author

**Gourav Vyas**
GitHub: [@gouravvyas14](https://github.com/gouravvyas14)

---

## License

MIT
