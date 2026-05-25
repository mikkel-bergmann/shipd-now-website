## ADDED Requirements

### Requirement: Animated neon-orb backdrop
The backdrop SHALL render five animated radial-gradient orbs in the sample's neon palette (cyan `#00e5ff`, blue `#3b82f6`, fuchsia `#d946ef`, pink `#ff007a`, spring-green `#00fa9a`) inside a heavily blurred container, overlaid by a dot-pattern mask and an SVG fractal-noise layer, matching the provided sample.

#### Scenario: Orbs animate
- **WHEN** the page is open
- **THEN** the orbs float continuously via CSS keyframe animation

#### Scenario: Behind content
- **WHEN** the backdrop renders
- **THEN** it sits behind the page content and does not capture pointer events on the noise overlay

### Requirement: Cursor-tracked interactive orb
One orb SHALL track the pointer with smooth interpolation, driven by `requestAnimationFrame` in a client component, and SHALL also respond to touch movement for mobile.

#### Scenario: Mouse tracking
- **WHEN** the user moves the mouse
- **THEN** the interactive orb eases toward an offset derived from the cursor position

#### Scenario: Touch tracking
- **WHEN** the user moves a touch point on a touch device
- **THEN** the interactive orb eases toward an offset derived from the touch position

### Requirement: Per-theme tuning via tokens
The same backdrop SHALL render in both themes, with base background, text color, and orb wash intensity (opacity/blur of the orb container and overlays) controlled by CSS variables so the orbs read as a soft wash on the light base while keeping text legible.

#### Scenario: Light theme readability
- **WHEN** the `light` theme is active
- **THEN** the backdrop renders as a lower-intensity wash on a light base and body text remains legible against it

#### Scenario: Neon theme intensity
- **WHEN** the `neon` theme is active
- **THEN** the orbs render at full intensity on the near-black base
