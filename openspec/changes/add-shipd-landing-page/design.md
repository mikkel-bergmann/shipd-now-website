## Context

`shipd-now-website` is an empty directory (now holding only this OpenSpec change and the brainstorming design at `docs/superpowers/specs/2026-05-25-shipd-landing-page-design.md`). We are building a single-page marketing site for shipd. The reference architecture is `mikkelbergmann-website` (Next.js 16 static export, Tailwind v4, CSS-variable theme system, lucide, `cn()`). Visual inputs: the provided ambient neon-orb + Space Grotesk sample, and layout cues from terax.app. The full requirements live in the four spec deltas under `specs/`.

## Goals / Non-Goals

**Goals:**
- Mirror the source project's static-export tooling so the result deploys to any static host.
- Reproduce the sample's ambient neon-orb backdrop (including cursor tracking) faithfully, in both themes.
- Ship a terax-style single-scroll landing page driving Download shipd.now and View on GitHub.
- Two-theme switching (neon/light) with no flash of incorrect theme.

**Non-Goals:**
- No blog / meta.json content pipeline, tag system, OG/thumbnail/favicon generators, KaTeX/Mermaid/Prism, or interactive product widgets (CAI tool, radar).
- No backend, analytics, or email capture wiring. CTAs are placeholders.

## Decisions

- **Static export over SSR/ISR.** Matches the source and the site is fully static marketing content. `output: 'export'`, `images.unoptimized: true`. Alternative (Vercel SSR) adds a runtime dependency for no benefit.
- **Tailwind v4 with CSS-variable theme tokens, no `tailwind.config.js`.** Mirrors the source exactly. Themes are `[data-theme="neon"]` / `[data-theme="light"]` blocks in `globals.css` that redefine the same token set; components reference `var(--token)`. Alternative (a class-per-theme or a CSS-in-JS lib) diverges from the proven source pattern.
- **Backdrop is shared across themes; tuned by tokens.** Per the user, both themes keep the orb animation. The `NeonBackdrop` client component is theme-agnostic; orb-container opacity/blur and overlay strength read from CSS variables that differ per theme. This avoids a second backdrop component and keeps the light variant a pure token swap. Alternative (separate light/dark backdrop components) duplicates animation logic.
- **Theme registry mirrors the source `lib/themes` shape** (`{ id, name, Backdrop }`) even though both themes share one Backdrop, so adding/removing a backdrop later is a one-line change and the structure stays familiar to anyone who knows the source.
- **Pre-paint bootstrap script** injected via `dangerouslySetInnerHTML` in `<head>` sets `data-theme` from `localStorage` before paint, exactly as the source does, to prevent FOUC. `suppressHydrationWarning` on `<html>`.
- **Orb mouse tracking ported into a `"use client"` component** using `requestAnimationFrame` and the sample's 0.08 interpolation factor and 0.6 offset, with mouse and touch listeners. Cleanup on unmount cancels the frame and removes listeners.
- **Copy centralized in `lib/content.ts`** as typed arrays (stats, features, faq) plus hero strings, sourced from `shipd-now/SHIPD-DESCRIPTION.md`. Sections are presentational and map over this data.
- **Package manager: npm** (source uses npm; lockfile committed). Node 20 is available.
- **House style enforced by review, not tooling:** no em dashes, no curly quotes in any copy.

## Risks / Trade-offs

- **Neon orbs on a light base may wash out text or look muddy** -> mitigate by exposing orb opacity/blur as per-theme CSS variables and lowering intensity plus raising base lightness in the light theme; verify legibility manually in both themes.
- **Heavy `blur(80px)` + large orbs can be GPU-costly on low-end devices** -> orbs are few (5) and animation is transform/opacity only (compositor-friendly); acceptable for a marketing page.
- **Next 16 / React 19 / Tailwind v4 version drift from the source** -> pin to the same major versions the source uses; run `tsc --noEmit` and a production build as the gate.
- **Placeholder CTA hrefs could ship to production by accident** -> mark each with a clear `TODO` comment and surface them in the proposal/impact so they are easy to find and replace.

## Migration Plan

Greenfield; no migration. Deploy is `npm run build` -> publish `out/`. Rollback is redeploying the previous static bundle. Real Download and GitHub URLs replace the placeholders when available.

## Open Questions

- Final Download and GitHub URLs (currently placeholders).
- Whether a product screenshot/demo asset will be added to the hero or a demo section later (out of scope for this change).
