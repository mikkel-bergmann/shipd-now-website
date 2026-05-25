## Why

shipd (the spec-driven engineering command center) has no public web presence. We need a marketing landing page that explains what shipd is and drives two actions: downloading shipd.now and viewing the GitHub repo. The site reuses the proven static-export architecture of mikkelbergmann-website, the Space Grotesk font and ambient neon-orb background from the provided sample, and layout cues from terax.app.

## What Changes

- Scaffold a new Next.js 16 + React 19 + TypeScript project in `shipd-now-website` configured for static export (`output: 'export'`), mirroring mikkelbergmann-website's tooling (Tailwind v4 via `@tailwindcss/postcss`, `@/*` path alias, flat ESLint config, shadcn `components.json`, `cn()` util, lucide icons).
- Add a two-theme system (`neon` default dark, `light`) with localStorage persistence and a pre-paint bootstrap script to avoid FOUC, plus a theme toggle in the header and footer.
- Port the ambient neon-orb backdrop verbatim from the sample (five animated radial-gradient orbs in the cyan/blue/fuchsia/pink/green palette, dot mask, SVG noise overlay, mouse/touch-tracked interactive orb). The backdrop renders in BOTH themes; only the base background and text tokens swap per theme.
- Build a single-scroll landing page with terax-style sections: header, hero (primary `Download shipd.now` + secondary `View on GitHub`, placeholder hrefs), problem, four numbered feature blocks, why-it's-different, download CTA band, FAQ, footer.
- Centralize marketing copy (drawn from `shipd-now/SHIPD-DESCRIPTION.md`) as typed data. House style: no em dashes, no curly quotes.

## Capabilities

### New Capabilities
- `site-shell`: project scaffolding, static-export config, root layout, fonts, metadata, header and footer chrome.
- `theme-system`: two named themes, persistence, pre-paint bootstrap, and a user-facing toggle.
- `ambient-backdrop`: the animated neon-orb background with cursor tracking, shared across themes and tuned per theme via CSS variables.
- `landing-page`: the marketing page sections and centralized copy that compose the home route.

### Modified Capabilities
<!-- None: greenfield project, no existing specs. -->

## Impact

- New project at `/Users/yoink/projects/shipd-now-website` (currently empty aside from this OpenSpec change and the design spec).
- New dependencies: next, react, react-dom, typescript, tailwindcss v4, @tailwindcss/postcss, clsx, tailwind-merge, lucide-react, eslint + next config. No backend, no runtime services.
- Build output: static `out/` directory deployable to any static host.
- CTA destinations are placeholders pending real download and GitHub URLs.
