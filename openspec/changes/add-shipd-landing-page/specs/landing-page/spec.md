## ADDED Requirements

### Requirement: Single-scroll landing page
The home route SHALL render, in order, the sections: hero, problem, features, why-it's-different, download CTA band, and FAQ, composed from presentational section components.

#### Scenario: Sections render in order
- **WHEN** the home page loads
- **THEN** the hero, problem, features, difference, download-CTA, and FAQ sections appear in that top-to-bottom order

### Requirement: Hero with dual CTA
The hero SHALL show an early-access/version pill, a large gradient headline, a subheadline drawn from shipd's description, a primary `Download shipd.now` button and a secondary `View on GitHub` button, and a row of stat pills.

#### Scenario: Primary and secondary CTAs present
- **WHEN** the hero renders
- **THEN** a prominent `Download shipd.now` button and a secondary `View on GitHub` button are shown

#### Scenario: Placeholder destinations
- **WHEN** the CTAs are rendered before real URLs exist
- **THEN** their hrefs point to placeholder targets marked with a TODO for later replacement

### Requirement: Feature blocks
The features section SHALL present four numbered blocks (01-04) covering org health at a glance, strategy you can see, a roadmap that updates itself, and AI for the planning busywork, each with an icon, heading, and short bullet list.

#### Scenario: Four numbered features
- **WHEN** the features section renders
- **THEN** exactly four numbered feature blocks appear with the four titles above

### Requirement: FAQ section
The FAQ section SHALL present expandable question-and-answer entries covering what shipd is, how status is derived, which tools it works with, and whether it is open source.

#### Scenario: Expand an answer
- **WHEN** a user activates a FAQ question
- **THEN** its answer expands into view

### Requirement: Centralized typed copy
All marketing copy (hero text, stat pills, feature entries, FAQ entries) SHALL be defined as typed data in a single content module so sections stay presentational and copy is edited in one place.

#### Scenario: Copy sourced from content module
- **WHEN** a section needs text
- **THEN** it reads from the typed content module rather than hardcoding strings inline
