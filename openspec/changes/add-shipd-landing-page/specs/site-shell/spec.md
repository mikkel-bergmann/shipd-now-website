## ADDED Requirements

### Requirement: Static-export Next.js project
The site SHALL be a Next.js 16 + React 19 + TypeScript App Router project configured to produce a fully static build (`output: 'export'`, `images.unoptimized: true`) deployable to any static host.

#### Scenario: Production build emits static output
- **WHEN** the build command runs
- **THEN** an `out/` directory of static HTML, CSS, and JS is produced with no Node.js server requirement

#### Scenario: Type check passes
- **WHEN** `tsc --noEmit` runs against the project
- **THEN** it completes with no type errors

### Requirement: Tooling mirrors mikkelbergmann-website
The project SHALL reuse the source project's tooling conventions: Tailwind CSS v4 via `@tailwindcss/postcss`, the `@/*` path alias to the project root, a flat ESLint config extending next core-web-vitals and typescript, a shadcn `components.json` (new-york, CSS variables, lucide), and a `cn()` helper in `lib/utils.ts`.

#### Scenario: cn helper merges classes
- **WHEN** `cn()` is called with conflicting Tailwind classes
- **THEN** it returns a single merged class string via clsx + tailwind-merge

#### Scenario: Path alias resolves
- **WHEN** a module imports from `@/lib/utils`
- **THEN** it resolves to the project-root `lib/utils.ts`

### Requirement: Root layout and chrome
The root layout SHALL load the Space Grotesk font (exposed as a CSS variable and applied on `<body>`), set site metadata (title, description, metadataBase), wrap content in the theme provider, and render the header, main content, footer, and backdrop with page content layered above the backdrop.

#### Scenario: Font and metadata applied
- **WHEN** any page renders
- **THEN** body text uses Space Grotesk and the document has the configured title and description

#### Scenario: Chrome present on every page
- **WHEN** the home page renders
- **THEN** the header, footer, and backdrop are present and the main content sits above the backdrop in stacking order

### Requirement: Header and footer
The header SHALL show the `shipd` wordmark, in-page nav links (Features, How it works, FAQ, GitHub), a theme toggle, and a compact Download action. The footer SHALL show link columns, a theme toggle, a version indicator, and copyright.

#### Scenario: Header navigation
- **WHEN** a user clicks an in-page nav link
- **THEN** the page scrolls to the corresponding section

#### Scenario: House style in copy
- **WHEN** any visible text is rendered
- **THEN** it contains no em dashes and no curly quotes (ASCII hyphens and straight quotes only)
