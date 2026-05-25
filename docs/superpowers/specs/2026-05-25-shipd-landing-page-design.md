# shipd-now-website — Landing Page Design

Date: 2026-05-25
Status: Approved for planning

## Goal

Build a single-page marketing site for **shipd** (the spec-driven engineering
command center in `/Users/yoink/projects/shipd-now`). It replicates the
*architecture* of `/Users/yoink/projects/mikkelbergmann-website` (Next.js static
export + Tailwind v4 + CSS-variable theme system), uses the **Space Grotesk**
font and the **ambient neon-orb background** from the provided sample, and takes
layout cues from https://terax.app/ (hero with dual CTA, version pill, stat
pills, numbered feature blocks, FAQ, footer columns).

## Non-goals (YAGNI)

- No blog / `meta.json` content pipeline, no tag system.
- No OG-image / thumbnail / favicon generators (a single static favicon is fine).
- No KaTeX / Mermaid / Prism / syntax highlighting.
- No CAI tool, radar charts, or other interactive article widgets.
- No backend, no email capture wiring (CTAs are placeholders for now).

## Tech stack (mirrors mikkelbergmann-website)

- **Next.js 16**, **React 19**, **TypeScript** (strict), App Router.
- `next.config.ts`: `output: 'export'`, `images.unoptimized: true`.
- **Tailwind CSS v4** via `@tailwindcss/postcss`; theme tokens live as CSS
  variables in `app/globals.css` (no `tailwind.config.js`).
- `tsconfig.json` with `@/*` -> project root path alias.
- `eslint.config.mjs` (flat config, next core-web-vitals + typescript).
- `components.json` (shadcn "new-york", CSS variables, lucide icons) — for the
  `cn()` convention and any future primitives.
- `lib/utils.ts` exporting `cn()` (clsx + tailwind-merge).
- `lucide-react` for icons.

## Theme system (two themes)

Ported in spirit from the source's cyberwave/median pattern:

- `components/theme-provider.tsx` — React context, reads/writes
  `localStorage["theme"]`, sets `document.documentElement.dataset.theme`.
- Pre-paint **bootstrap script** injected in `app/layout.tsx` `<head>` to set
  `data-theme` before first paint (avoids FOUC). Default theme: `neon`.
- `components/theme-selector.tsx` — toggle/dropdown (in header and footer).
- `components/backdrop.tsx` — dispatches to the active theme's `Backdrop`.
- `lib/themes/{index,neon,light}.ts` — registry: `Theme = { id, name, Backdrop }`.

### `neon` theme (default, dark)
- Base background `#050505`. Foreground white / muted `#8aa0b5`.
- **Ambient orb backdrop** ported verbatim from the sample:
  - Five radial-gradient orbs in the exact neon palette — cyan `#00e5ff`,
    blue `#3b82f6`, fuchsia `#d946ef`, pink `#ff007a`, spring-green `#00fa9a`.
  - Container `filter: blur(80px)`, `opacity: 0.9`, float keyframes.
  - Dot-pattern mask (`radial-gradient(circle, black 1.5px, transparent 1.5px)`,
    14px tiles) and an SVG fractal-noise overlay at `opacity: 0.04`.
  - One mouse/touch-tracked interactive orb (`#interactive-orb-wrapper`) with
    smooth interpolation, ported from the sample's `<script>` into a
    `"use client"` React component using `requestAnimationFrame`.
- Headings: `Space Grotesk` 500, letter-spacing `-0.06em`, gradient
  `#ffffff -> #a1a1aa` text fill. Body: weight 300, letter-spacing `0.05em`,
  color `#8aa0b5`.

### `light` theme
- Light surface (e.g. `#f6f7fb` base, dark text), **same animated orb backdrop**
  as neon (the user wants the colour animation in both themes). The backdrop
  component is shared; only the base background + text tokens swap via the
  `[data-theme="light"]` CSS block.
- The orb container's opacity / blur (and the dot-mask + noise overlay) are tuned
  per theme via CSS variables so the neon orbs read as a soft, lower-intensity
  wash on the light base while keeping body text legible. Headings/body still use
  the dark-text light-theme tokens, not the white->gray gradient.
- Same Space Grotesk type throughout.

Because both themes use the backdrop, `lib/themes/light.ts` sets the same
`Backdrop` component as `neon` (not `null`); the visual difference comes from
the CSS-variable token swap, not from removing the orbs.

### Fonts
- **Space Grotesk** loaded via `next/font/google` (weights 300-700), exposed as
  `--font-space-grotesk` and applied on `<body>`.

## House style

Match the user's other repo: **no em dashes, no curly quotes** in any visible
copy or code — ASCII hyphens and straight quotes only.

## Page structure (single scroll, terax-style)

Root layout: `<ThemeProvider>` wraps `<Header />`, `<main>` (the page),
`<Footer />`, `<Backdrop />`. Content sits at `z-index` above the backdrop.

1. **Header** — `shipd` wordmark (left); nav links Features / How it works / FAQ
   / GitHub; theme toggle; small `Download` button (right). Sticky, translucent.
2. **Hero** — early-access/version pill; large gradient headline; subheadline
   ("shipd turns the specs your engineers already write into a live org-health
   dashboard — rendered with an ASCII hyphen"); primary **`Download shipd.now`**
   button + secondary **`View on GitHub`** outline button; row of stat pills
   (Git-native, Multi-repo, No status meetings, Open source).
3. **Problem** — the "data exists, trapped in tickets nobody trusts" framing
   from SHIPD-DESCRIPTION.md.
4. **Features** — four numbered blocks (01-04), each icon + heading + short
   bullet list, alternating layout:
   - 01 Org health at a glance
   - 02 Strategy you can see
   - 03 A roadmap that updates itself
   - 04 AI for the planning busywork
5. **Why it's different** — short Jira-vs-shipd contrast.
6. **Download / CTA band** — repeats primary `Download shipd.now` + GitHub.
7. **FAQ** — lightweight accordion (What is shipd? How is status derived?
   Which tools does it work with? Is it open source?). Native `<details>` or a
   small client component.
8. **Footer** — link columns, theme switcher, version indicator, copyright.

All CTA `href`s are placeholders (`#`) with a TODO comment for real URLs later.
Copy is drawn directly from `shipd-now/SHIPD-DESCRIPTION.md`.

## Component inventory

```
app/
  layout.tsx          # fonts, metadata, theme bootstrap, providers, chrome
  page.tsx            # composes the landing sections
  globals.css         # Tailwind v4 import + CSS-variable themes + orb styles
components/
  header.tsx
  footer.tsx
  theme-provider.tsx
  theme-selector.tsx
  backdrop.tsx
  neon-backdrop.tsx   # "use client" ambient orbs + mouse tracking
  sections/
    hero.tsx
    problem.tsx
    features.tsx
    difference.tsx
    download-cta.tsx
    faq.tsx
  ui/                 # (only if a primitive is genuinely needed)
lib/
  utils.ts            # cn()
  themes/
    index.ts
    neon.ts
    light.ts
  content.ts          # typed copy (hero text, features[], faq[], stats[])
public/
  (favicon + any static assets)
```

`lib/content.ts` centralizes the marketing copy as typed data so sections stay
presentational and copy is easy to edit.

## Build & verification

- `npm run dev` (or pnpm) serves locally; `npm run build` produces `out/`.
- Verify: dev server renders, theme toggle switches neon<->light and persists,
  orb backdrop animates and tracks the cursor in both themes (softer wash on the
  light base), `next build` static export succeeds, `tsc --noEmit` is clean.
