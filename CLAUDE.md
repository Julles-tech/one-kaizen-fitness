# CLAUDE.md — One Kaizen Fitness

This file documents the project for future Claude Code sessions (and human
developers). Read it before making structural changes.

## 1. Project overview

**Business:** One Kaizen Fitness — an independent gym in Lotus Queen
Building, Cagayan Valley Road, Santa Rita, Guiguinto, 3015 Bulacan,
Philippines.

**Industry:** Fitness / gym (open gym access, one-on-one personal coaching,
boxing & circuit training).

**Target customer:** All genders and ages — from students training on a
budget to adults building a long-term habit. Pricing is genuinely built
around this: every rate has a lower student tier.

**Brand tone:** active, motivation, commitment, lifestyle, community.

**Key conversion goals (in priority order):**
1. Message the gym on Facebook Messenger (primary CTA sitewide, plus a
   persistent floating action button).
2. Visit in person (address, hours, and an embedded map on `/contact`).
3. Book a coaching session (`/programs`, `/pricing`, `/contact`).

**Site concept / thesis:** the whole site is built around the literal
meaning of "kaizen" — 改善, continuous, incremental improvement — rather
than generic gym-hype copy. Headline, process section, blog, and about page
all reinforce "get 1% better, one session at a time" instead of promising
overnight transformation. This was the single differentiated idea the
design leans on (see §4, "Signature").

## 2. Tech stack & rationale

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) + TypeScript | Meets the "Next 14+" requirement using the current stable release from `create-next-app`; App Router gives per-page metadata, `generateStaticParams`, and route handlers out of the box. |
| Styling | Tailwind CSS v4 (CSS-first `@theme` config in `globals.css`) | No `tailwind.config.ts` needed in v4 — design tokens (color, font, radius) live directly in `src/app/globals.css`, which doubles as living documentation of the design system. |
| Animation | Framer Motion (scroll reveals, nav, micro-interactions) + React Three Fiber / drei (hero 3D) | Framer Motion for all 2D interaction/scroll work; R3F for the one deliberate 3D moment (see §4). |
| Forms | react-hook-form + Zod (`@hookform/resolvers/zod`) | Type-safe client validation shared with the server via `src/lib/validation.ts`. |
| Icons | lucide-react | Note: lucide-react 1.x removed brand/logo glyphs (Facebook, Instagram, etc.) — see `src/components/ui/social-icons.tsx` for the small hand-drawn replacements. |
| Package manager | npm | Per brief. |

No UI kit was installed via the shadcn CLI; instead a handful of
shadcn-style primitives were hand-built in `src/components/ui/` (Button,
Card, Accordion — the last wraps `@radix-ui/react-accordion` directly) to
avoid pulling in a full component library for ~6 primitives.

## 3. Design system

Tokens live in `src/app/globals.css` under `:root` (light) and `.dark`
(dark), remapped into Tailwind's `@theme inline` block so they're usable as
`bg-void`, `text-electric`, etc. anywhere in the app.

**Color** (dark mode values — the brand's natural state, see §5 for why):
| Token | Hex | Use |
|---|---|---|
| `--color-void` | `#0a0c0e` | Page background |
| `--color-surface` | `#14181d` | Card / panel surface |
| `--color-electric` | `#29a9e0` | Primary brand blue — pulled from the gym's logo and rate-card typography |
| `--color-ember` | `#f4a93e` | Secondary accent — pulled from the amber price highlights on the gym's rate card |
| `--color-bone` | `#f5f3ec` | Primary text on dark |
| `--color-steel` | `#838c94` | Muted / secondary text |

Light mode remaps the same token names to a warm off-white base with
darker, WCAG-AA-safe electric/ember values — see the `:root` block above
`.dark` in `globals.css`.

**Type:**
- **Display — Anton** (`next/font/google`, `--font-anton`): bold, condensed,
  poster-weight. Chosen because it echoes the blocky athletic typography
  already used on the gym's own printed rate cards — not a generic display
  face picked at random.
- **Body — Manrope** (`--font-manrope`): geometric, warm, highly legible at
  small sizes for long-form copy (blog, FAQ answers).
- **Utility/mono — JetBrains Mono** (`--font-jetbrains`): used sparingly for
  eyebrows, nav labels, stats, and prices — gives numbers a "measured,
  tracked" feel that reinforces the kaizen/incremental-progress concept.

**Spacing / radius:** small, mostly-sharp radii (`--radius-xs` 3px through
`--radius-lg` 14px) — deliberately restrained, not the rounded-everything
SaaS look. The one recurring geometric flourish is `.clip-kaizen`, a
clipped top-right/bottom-left corner cut (see `globals.css`) used on hero
imagery, the pricing teaser card, and the about-page photo — a single
repeated angular motif rather than decoration applied inconsistently.

**Signature element:** the hero's 3D piece (`src/components/three/`) is an
abstract wireframe icosahedron ("the work") orbited by three rings at
different speeds ("the compounding") — not a literal dumbbell or barbell
render. It's a visual metaphor for kaizen (small, repeated orbits around a
steadily-refined core) rather than a generic "fitness = weights" cliché.

## 4. Reference site — what was replicated from Anytime Fitness PH

Per the brief, layout rhythm and interaction mechanics (not content, not
branding) were modeled on anytimefitness.ph:

- **Transforming sticky nav** — transparent over the hero, solidifies with a
  blur + border on scroll (`src/components/sections/navbar.tsx`).
- **Full-screen mobile menu** with staggered per-link entrance animation,
  matching the reference's mobile nav energy.
- **Repeated conversion bands** — `<CtaBand />` appears at the bottom of
  every page with page-specific copy, mirroring the reference's habit of
  re-pitching the primary CTA between every major section.
- **Stat strip** directly under the hero (member count, coach count, years
  in business) as an immediate credibility signal.
- **Scroll-triggered reveal animations** on every section (`Reveal` /
  `RevealGroup` / `RevealItem` in `src/components/ui/reveal.tsx`), with
  consistent easing/duration across the whole site rather than one-off
  animation values per component.

Everything else — copy, imagery, palette, logo, the kaizen concept, the 3D
piece, pricing structure — is original to One Kaizen Fitness.

## 5. Dark mode

Dark is the default and the brand's natural state — the gym's actual
interior is black with blue signage, and the logo is designed for a black
background (it ships with a solid black canvas baked into the source
file). Every visitor loads in dark mode regardless of OS/browser
`prefers-color-scheme`; light mode is fully implemented and WCAG-AA
checked (see `:root` in `globals.css`), but is opt-in only, via a manual
toggle in the nav (`src/components/ui/theme-toggle.tsx`), which persists
to `localStorage` and is the only thing that switches a visitor to light.

Implementation detail: theme state is read via `useSyncExternalStore`
(`src/lib/use-media-query.ts`), not a `useEffect` + `useState` pair — this
avoids both the hydration-flash and the `react-hooks/set-state-in-effect`
lint error that the effect-based pattern produces under the project's
ESLint config.

## 6. Folder structure

```
src/
  app/                    Routes (App Router). One folder per page;
                           [slug] folders use generateStaticParams.
    api/contact/route.ts  Contact form POST handler (see §8)
    sitemap.ts, robots.ts Dynamic SEO routes
    icon.png, apple-icon.png  Favicon set, generated from the gym's logo
  components/
    ui/                   Generic primitives (Button, Card, Accordion,
                           Reveal, theme toggle, form-field helpers)
    sections/              Page-level building blocks (Navbar, Footer,
                           Hero, CtaBand, PricingTables, GalleryGrid, …)
    three/                 R3F hero scene, code-split via next/dynamic
                           with ssr:false + a reduced-motion static fallback
  content/                 Typed content data (programs, pricing, team,
                           testimonials, gallery, blog, FAQ, stats) — the
                           site's copy lives here, not scattered in JSX
  lib/                     site-config.ts (business data), seo.ts,
                           validation.ts (Zod schema), use-media-query.ts,
                           utils.ts (cn helper)
public/images/             logo.webp, community.webp (both sourced from
                           the client's own provided photos)
```

## 7. Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — must be zero errors/warnings
npm run start    # serve the production build
npm run lint     # ESLint (eslint-config-next, flat config)
```

**Deployment:** Vercel-ready as-is (`next build` succeeds cleanly). Push to
a GitHub repo and import it in Vercel, or run `vercel` from the project
root. Set the environment variables from `.env.example` in the Vercel
project settings before going live.

## 8. Placeholders / assumptions to review

The brief left several fields blank or asked for invented content. Every
item below should be checked/replaced before the site goes live.

**Business details (invented — brief didn't specify):**
- Phone number (`0917 214 3390`), email (`hello@onekaizenfitness.ph`),
  Messenger handle/URL, Facebook and Instagram handles — all placeholders
  in `src/lib/site-config.ts`. Replace with the gym's real accounts.
- Operating hours (Mon–Fri 5:00 AM–9:30 PM, Sat 6:00 AM–8:00 PM, Sun
  7:00 AM–12:00 NN) — typical PH gym hours, not confirmed by the client.
- Founding year (2021), active member count ("300+"), coach count (6),
  coached-sessions-per-year stat ("1,300+") — all in `src/content/stats.ts`
  and `site-config.ts`. Marked inline with `// PLACEHOLDER` comments.
- Domain (`onekaizenfitness.ph`) — the site isn't deployed there yet; set
  `NEXT_PUBLIC_SITE_URL` once a real domain exists.

**Real content (not placeholders):**
- Coaching team on `/about` (`src/content/team.ts`) — real names and photos,
  cropped from the gym's own coach-profile posters
  (`photos/coaches/Coach *.jpg`). `focus` tags are each coach's actual
  certifications as printed on their poster (e.g. Coach Jayson's boxing
  striking-protocol cert, Coach Enrico's Gold's Gym FIC). Bios are kept
  short and factual since we only have certifications on file, not a
  personal background for each coach — expand with real bios if the client
  provides them.
- Written reviews on `/` and `/testimonials` (`testimonials` array in
  `src/content/testimonials.ts`) are verbatim, client-provided reviews from
  the gym's actual public Facebook and Google listings — real names, real
  quotes, unedited. Star ratings aren't all stated explicitly in the review
  text (Emmanuel Ibana's is the only one that calls out "Five ⭐"); the rest
  default to 5 to match the uniformly positive tone of what was provided —
  swap in the real per-review star count if it's confirmed later.
- Video testimonials on `/testimonials` (`videoTestimonials` array, same
  file) embed the gym's actual public Facebook Reels, with poster
  thumbnails downloaded directly from Facebook's CDN (not screenshots).
  Captions read "Member Testimonial" rather than a name because we don't
  have each person's real name/role on file — pairing an invented name with
  a real, identifiable person's video would misrepresent them. Swap the
  `label` for the real name once confirmed with each member.
- The "Progress Wall" on `/gallery` (`progressWall` array in
  `src/content/gallery.ts`) uses the gym's real 100-Day Challenge photos
  (`photos/progress-wall/`) — five competition-placement slides (Grand
  Winner through 4th Place) and five individual member before/afters,
  each opening a popup with a description on click. Only Marie Bedania's
  photo has a name/measurements printed on it in the source image; the
  other four before/afters stay unnamed rather than inventing an identity
  to pair with a real, identifiable person's photo. Numbers quoted in each
  description (starting weight, dates, measurements) are only used where
  they're actually legible in the source image — not estimated.
- `/gallery`'s facility/training photo grid has one real photo (the
  client-provided gym/community shot) and several labeled "Photo coming
  soon" placeholder tiles (`src/content/gallery.ts` — add an `image` path
  to light each one up).
- Blog posts (`src/content/blog.ts`) are written in-house to demonstrate
  the kaizen positioning; they're original content but not written by the
  client's actual coaches as attributed.

**Pricing:** sourced directly from the two rate-card images the client
provided (`src/content/pricing.ts`) — these numbers are real, just
re-laid-out into a new page structure. The source images themselves are
not used anywhere on the site, per the brief.

**Contact form delivery:** `/api/contact` validates and currently only
`console.log`s submissions — see the `TODO` comment in
`src/app/api/contact/route.ts` and `.env.example` for wiring up real email
(e.g. Resend) or Messenger delivery (Meta Graph API) before launch.

## 9. Notes on autonomous design/scope decisions

- **No separate `/shop` or `/menu`-style page** — programs are naturally
  three items, so `/programs` (list) + `/programs/[slug]` (detail) covers
  the "individual service detail page" requirement without an unnecessary
  extra layer.
- **Pricing lives on its own `/pricing` page**, not folded into
  `/programs`, because the source rate card has enough structure (member
  vs. walk-in × student vs. regular × six term lengths) to need dedicated
  layout and interactive toggles (`src/components/sections/pricing-tables.tsx`).
- **No location-finder / multi-branch UI**, unlike the Anytime Fitness
  reference — this is a single-location gym, so `/contact` carries the one
  address, hours, and embedded map instead.
- **Google Maps embed uses the no-API-key `/maps?q=...&output=embed` URL**
  form rather than a JS Maps SDK, since no Maps API key was provided and
  none is required for a static embedded pin.
