---
name: Kinetic Precision
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393d'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b1f'
  surface-container: '#1e1f23'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343539'
  on-surface: '#e3e2e7'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e3e2e7'
  inverse-on-surface: '#2f3034'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#f9f5f5'
  on-tertiary: '#313030'
  tertiary-container: '#dcd9d8'
  on-tertiary-container: '#605e5e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c9c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#121317'
  on-background: '#e3e2e7'
  surface-variant: '#343539'
typography:
  display-xl:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  section-padding: 120px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 64px
---

## Brand & Style

This design system is engineered to evoke a sense of high-performance engineering and elite athleticism. The brand personality is precise, authoritative, and visionary, targeting high-achieving professionals and tech enthusiasts who view their health metrics as critical data.

The visual direction merges **Minimalism** with **Glassmorphism**. By utilizing deep, light-absorbing backgrounds contrasted against vibrant, luminous accents, we create a "cockpit" feel—highly functional yet luxurious. The layout relies on generous whitespace to create a sense of "breathing room," allowing the product photography to remain the focal point. Translucent layers and frosted glass effects are used sparingly to suggest depth and modern sophistication without cluttering the interface.

## Colors

The palette is rooted in a "True Dark" philosophy to maximize the contrast of the OLED screens the product mimics. 

- **Primary (Electric Cyan):** A high-vibrancy accent used exclusively for calls to action, active health metrics, and critical data points. It represents energy and technological advancement.
- **Secondary (Sleek Gray):** Used for elevated surfaces and card backgrounds to provide subtle separation from the abyss of the primary background.
- **Tertiary (Deep Black):** The foundation of the experience. It ensures that the edges of the device hardware disappear into the software.
- **Neutral:** A range of cool-toned grays used for secondary text and decorative borders, maintaining a monochromatic professional feel.

## Typography

This design system utilizes a dual-font approach to balance technical character with readability. **Space Grotesk** is used for all headlines and labels to provide a geometric, futuristic edge that feels "engineered." Its distinct glyphs reinforce the tech-focused nature of the smartwatch.

**Inter** serves as the workhorse for body copy and technical specifications. It is selected for its exceptional legibility at small sizes and its neutral, systematic aesthetic that does not compete with the high-impact headlines. Large "Display" sizes should use tight letter spacing to appear more cohesive and aggressive, while "Label" styles use increased tracking for a premium, editorial look.

## Layout & Spacing

The system follows a **12-column fixed grid** for desktop, centered within the viewport. Spacing is governed by a strict 8px linear scale to ensure mathematical precision across all components.

Horizontal layout is characterized by "Heroic Margins," pushing content toward the center to emphasize focus. Vertical rhythm is expansive; section padding is intentionally large (120px+) to ensure that each feature of the watch is given the spotlight it deserves. Content within cards and modules should use "stack" variables to maintain consistent internal density.

## Elevation & Depth

Depth in this design system is achieved through **Glassmorphism** and light-source simulation rather than traditional drop shadows.

- **Surface Tiers:** The base layer is `#0A0A0A`. Elevated cards use a semi-transparent fill of `#1A1A1A` at 60% opacity with a `backdrop-filter: blur(20px)`.
- **Ghost Borders:** Elements are defined by 1px solid strokes. For standard cards, use a low-opacity white (10%). For active or highlighted elements, use the Primary Electric Cyan at 30% opacity.
- **Luminescence:** Instead of shadows, use subtle outer glows (diffused shadows with the primary color at 10-15% opacity) for buttons and active states to make them appear as if they are emitting light.

## Shapes

The shape language is "Soft-Tech." While the brand is aggressive, the physical product features precision-milled curves. The UI reflects this with subtle rounding that avoids the playfulness of fully rounded corners.

- **Small elements (Inputs/Chips):** Use `rounded` (0.25rem) for a crisp, precise feel.
- **Medium elements (Cards/Buttons):** Use `rounded-lg` (0.5rem) to provide a premium, modern silhouette.
- **Iconography:** Use thin-line (1.5px weight) icons with sharp terminals to match the technical typography.

## Components

- **Buttons:** Primary buttons feature a solid Electric Cyan fill with black text, using a high-contrast sans-serif label. Secondary buttons are "Ghost" style with 1px borders and a subtle backdrop blur.
- **Glass Cards:** Used for health metrics (e.g., Heart Rate, Sleep Tracking). They must feature a 1px top-light border to simulate light hitting the edge of glass.
- **Metric Chips:** Small, high-contrast badges used to display real-time data status (e.g., "GPS LOCKED"). Use a monospace font variant if available for a "raw data" feel.
- **Progress Indicators:** Use thin, circular gauges for health goals, utilizing the primary accent color against a dark gray track. 
- **Interactive Graphs:** Line charts should be anti-aliased and thin, using the primary color with a subtle vertical gradient fill below the line to create a sense of volume.
- **Input Fields:** Minimalist underlines or subtle dark-gray containers with focus states that trigger a thin Electric Cyan glow.