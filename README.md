# Kikki's Cafe — Raipur

A premium, scroll-driven marketing website for **Kikki's Cafe**, Raipur's
favourite 100% pure-vegetarian comfort café (GE Road, near Vivekananda Ashram).

The centerpiece is a **cinematic 3D cold-coffee glass that fills with liquid in
real time as you scroll** through the pinned hero — milky beige at the bottom,
deepening to rich coffee at the top, with tagline reveals and a "clink" at full.

> **Raipur's favourite comfort café.** · Founded with love in 2015.

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | **Next.js 16** (App Router) · React 19 · TypeScript |
| Styling | **Tailwind CSS v4** + a warm CSS-variable token system |
| 3D hero | **react-three-fiber v9** · drei · postprocessing (Bloom) |
| Scroll | **Lenis** (smooth) + **GSAP ScrollTrigger** (hero pin) bridged via a **Zustand** store |
| Motion | **Framer Motion** (section/card reveals, menu filter crossfade) |
| Fonts | Playfair Display · DM Sans · Cormorant Garamond (`next/font`) |
| Deploy | **Vercel** (region `bom1` / Mumbai) |

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — site runs fully on fallback data
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

The site renders completely **without any API keys** — Google reviews fall back
to bundled sample data and the map shows a styled placeholder.

## Architecture notes

- **One authoritative scroll system.** Lenis owns smooth scrolling; GSAP
  ScrollTrigger pins the hero (via CSS `sticky` over a 300vh wrapper) and writes
  `[0,1]` progress into a Zustand store (`lib/store/heroProgress.ts`). The R3F
  scene reads that progress transiently in `useFrame` (no per-frame React
  re-render); the overlay subscribes to boolean thresholds (40% / 80%).
- **Hero is procedural** (no `.glb`): a tapered glass + a liquid cylinder scaled
  from the bottom (its flat top cap is the meniscus) + a whipped-cream dome +
  straw + condensation particles, lit by a procedural Lightformer environment
  (no network HDR). Swap in a `.glb` later in `components/hero/CoffeeGlass.tsx`.
- **Graceful degradation.** `prefers-reduced-motion` or missing WebGL renders a
  static hero image with the tagline as text. The static hero is also the SSR /
  no-JS output, so the `<h1>` is always in the initial HTML.
- **Performance.** The 3D canvas is `next/dynamic({ ssr:false })` + Suspense, the
  render loop pauses when the hero scrolls out of view, `dpr` is clamped `[1,2]`,
  and bloom is skipped on mobile.
- **Google data** (`lib/places.ts`) is fetched server-side with ISR
  (`revalidate: 3600`) and falls back to `lib/reviews-fallback.ts`. The Places
  key is server-only and never reaches the client.
- **Business info** lives in one place: `lib/site.ts`. **Menu** in `lib/menu-data.ts`.

## Project setup checklist (TODOs)

Drop real values in and the placeholders disappear:

- [ ] `GOOGLE_PLACES_API_KEY` → `.env.local` (live ratings + reviews)
- [ ] `GOOGLE_PLACE_ID` → search Maps for "Kikki's Cafe, GE Road, Raipur", copy the Place ID
- [ ] `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` → live Find-Us map
- [ ] `NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID` → dark map style (via Maps JS API for true dark tiles)
- [ ] Real brand **logo** (replace `components/ui/CoffeeCupMotif.tsx` usages)
- [ ] **Licensed photos** — cold coffee, sizzler, fried rice, pasta, interior, books, evening ambiance (pass `src` to `PlaceholderImage`)
- [ ] Confirm exact **hours** (listed 12pm–11pm)
- [ ] **Order URLs** — Zomato / Swiggy / magicpin (`lib/site.ts`)
- [ ] Instagram **embed tool** (Curator.io / Elfsight / native) for the live feed
- [x] `og:image` + favicon — branded cards are auto-generated (`app/opengraph-image.tsx`, `app/icon.tsx`); optionally swap in a food photo
- [ ] Verify **phone** (+91 77122 28425) and whether a **second outlet** exists
- [ ] Set the **production domain** in `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`
- [ ] Optional: a custom `.glb` cold-coffee glass model

## Deploy (Vercel)

1. Push to GitHub (already wired to `github.com/ItsDee19/kikkis-cafe`).
2. Import the repo on Vercel — it auto-detects Next.js.
3. Add the env vars above in **Project → Settings → Environment Variables**.
4. Deploy. `vercel.json` pins the Mumbai (`bom1`) region.

## Structure

```
app/            layout (fonts, metadata, JSON-LD), page (home), menu/, robots, sitemap
components/
  hero/         HeroSection (pin), Hero3D (canvas), CoffeeGlass, Condensation, overlays, fallback
  sections/     Loader, Nav, BrandStory, VegPromise, SignatureDishes, MenuExplorer,
                MenuFull, VibeGallery, Reviews(+Carousel), FindUs, OrderOnline, InstagramFeed, Footer
  ui/           Button, DishCard, FilterTabs, StarRating, VegBadge, CoffeeCupMotif, PlaceholderImage, SectionWrapper
  providers/    SmoothScrollProvider (Lenis ↔ GSAP)
lib/            site, menu-data, places, reviews-fallback, cn, hooks/, store/
```
