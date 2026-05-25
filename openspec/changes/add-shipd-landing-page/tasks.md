## 1. Project scaffolding (site-shell)

- [x] 1.1 Create `package.json` with next 16, react 19, react-dom 19, typescript, tailwindcss v4, @tailwindcss/postcss, clsx, tailwind-merge, lucide-react, eslint + eslint-config-next; scripts: `dev`, `build`, `start`, `lint`
- [x] 1.2 Add `next.config.ts` with `output: 'export'` and `images.unoptimized: true`
- [x] 1.3 Add `tsconfig.json` (strict, `@/*` -> root), `next-env.d.ts`, `postcss.config.mjs` (@tailwindcss/postcss), `eslint.config.mjs` (flat, next core-web-vitals + typescript), `components.json` (new-york, css vars, lucide), `.gitignore` already present
- [x] 1.4 Create `lib/utils.ts` exporting `cn()` (clsx + tailwind-merge)
- [x] 1.5 Run `npm install` and confirm `tsc --noEmit` passes on the empty scaffold

## 2. Theme system

- [x] 2.1 Create `lib/themes/index.ts` (Theme type `{ id, name, Backdrop }`, registry, default `neon`, `getTheme`/`isThemeId` helpers) and `lib/themes/neon.ts`, `lib/themes/light.ts` (both reference the shared backdrop component)
- [x] 2.2 Create `components/theme-provider.tsx` (`"use client"`): context holding current theme, reads/writes `localStorage["theme"]`, sets `document.documentElement.dataset.theme`
- [x] 2.3 Create `components/theme-selector.tsx` toggle used in header and footer
- [x] 2.4 Add the pre-paint theme bootstrap script (set `data-theme` from storage, default `neon`) for injection into the layout `<head>`

## 3. Global styles and tokens

- [x] 3.1 Create `app/globals.css`: `@import "tailwindcss"`, `@theme inline` token remaps, and the base token set
- [x] 3.2 Add `[data-theme="neon"]` tokens (base `#050505`, white/`#8aa0b5` text, full orb intensity) and `[data-theme="light"]` tokens (light base, dark text, reduced orb intensity)
- [x] 3.3 Port the orb/backdrop CSS from the sample (ambient-mask dot pattern, noise-overlay, ambient-container blur/opacity, orb-1..5 gradients + float keyframes, interactive-orb-wrapper) wired to per-theme CSS variables for opacity/blur

## 4. Ambient backdrop

- [x] 4.1 Create `components/neon-backdrop.tsx` (`"use client"`): render the orb DOM + mask + noise overlay from the sample
- [x] 4.2 Implement cursor + touch tracking with `requestAnimationFrame` (0.08 interp, 0.6 offset), cleaning up the frame and listeners on unmount
- [x] 4.3 Create `components/backdrop.tsx` dispatcher that renders the active theme's `Backdrop`

## 5. Layout and chrome

- [x] 5.1 Create `app/layout.tsx`: load Space Grotesk via `next/font/google` (weights 300-700) as `--font-space-grotesk`, set metadata, inject bootstrap script, wrap in ThemeProvider, render Header / main / Footer / Backdrop with content above the backdrop
- [x] 5.2 Create `components/header.tsx` (wordmark, nav links, theme toggle, compact Download button; sticky/translucent)
- [x] 5.3 Create `components/footer.tsx` (link columns, theme toggle, version indicator, copyright)

## 6. Content and landing sections

- [x] 6.1 Create `lib/content.ts` with typed hero strings, `stats[]`, `features[]` (4 entries, 01-04), and `faq[]`, copy sourced from shipd-now/SHIPD-DESCRIPTION.md (no em dashes, no curly quotes)
- [x] 6.2 Create `components/sections/hero.tsx` (version pill, gradient headline, subheadline, primary `Download shipd.now` + secondary `View on GitHub` with placeholder hrefs + TODO, stat pills)
- [x] 6.3 Create `components/sections/problem.tsx`
- [x] 6.4 Create `components/sections/features.tsx` (four numbered blocks, icon + heading + bullets, alternating layout)
- [x] 6.5 Create `components/sections/difference.tsx` (Jira-vs-shipd contrast)
- [x] 6.6 Create `components/sections/download-cta.tsx` (repeat primary + GitHub CTAs)
- [x] 6.7 Create `components/sections/faq.tsx` (expandable Q&A entries)
- [x] 6.8 Create `app/page.tsx` composing the sections in order; add a static favicon under `app/`

## 7. Verification

- [x] 7.1 Run `tsc --noEmit` clean
- [x] 7.2 Run `npm run build` and confirm static export to `out/` succeeds
- [x] 7.3 Run `npm run dev` and manually verify: sections render in order; theme toggle switches neon<->light and persists across reload with no FOUC; orbs animate and track cursor/touch in both themes; light theme text stays legible; CTAs are present with placeholder hrefs
- [x] 7.4 Grep visible copy for em dashes and curly quotes; confirm none
