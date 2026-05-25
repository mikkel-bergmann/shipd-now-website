## ADDED Requirements

### Requirement: Two named themes
The site SHALL provide two themes, `neon` (default, dark) and `light`, registered in a `lib/themes` registry where each theme declares an id, a display name, and a backdrop component.

#### Scenario: Default theme on first visit
- **WHEN** a visitor with no stored preference loads the site
- **THEN** the `neon` theme is applied

#### Scenario: Both themes use the backdrop
- **WHEN** either theme is active
- **THEN** the ambient backdrop component is rendered (light is not backdrop-less)

### Requirement: Theme persistence and bootstrap
The active theme SHALL be persisted in `localStorage` and applied to `document.documentElement` via `data-theme`. A bootstrap script SHALL run before first paint to set `data-theme` from storage so there is no flash of the wrong theme.

#### Scenario: Preference persists across reloads
- **WHEN** a user selects a theme and reloads the page
- **THEN** the previously selected theme is applied

#### Scenario: No flash of incorrect theme
- **WHEN** a user whose stored theme is `light` loads the page
- **THEN** the light theme is applied before first paint with no visible dark flash

### Requirement: User-facing theme toggle
A theme toggle SHALL be available in both the header and footer, switching the active theme and updating both storage and the `data-theme` attribute.

#### Scenario: Toggling switches theme
- **WHEN** a user activates the theme toggle
- **THEN** the active theme changes, the page restyles via the swapped CSS variable tokens, and the new value is written to storage
