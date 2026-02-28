# Design Log 006: Visual Refinement & Spacing Polish

## Problem
The current layout has the right structure but needs more "breathing room" (negative space). Some font sizes are not impactful enough, and the logo needs to be more prominent to establish brand authority. Navigation links also need a functionality audit.

## Refinement Goals

### 1. Spacing & Margins (Architectural Rhythm)
- **Section Spacing**: Increase `padding: 120px 0` to `padding: 160px 0` for major sections.
- **Inner Margins**: Use a consistent `gap` system (e.g., `80px` for large grids, `40px` for mid-level elements).
- **Negative Space**: Ensure at least `20vh` of empty space between distinct conceptual modules.

### 2. Typography & Hierarchy
- **Primary Headings**: Increase `clamp` sizes. Max out at `10rem` for the Hero.
- **Sub-headings**: Increase `letter-spacing` to `8px` for that premium look.
- **Line Heights**: Increase to `1.8` for body text to improve legibility against the dark background.

### 3. Logo & Brand Impact
- **Logo Size**: Increase the icon size and font-weight.
- **Logo Contrast**: Add a subtle glow or a stronger metallic color gradient.
- **Hero Alignment**: Position the logo in a way that it becomes the anchor of the split-hero design.

### 4. Navigation & CTAs
- **Audit**: Verify every `href` points to a valid ID.
- **CTA Hover**: Add a more distinct scale effect (`scale(1.05)`) and color shift.

## Implementation Plan
1.  **CSS Variable Update**: Adjust spacing and typography variables.
2.  **Hero Refactor**: Tweak the layout to make the logo and headline pop.
3.  **Link Audit**: Update `index.html` to ensure all links (e.g., `#services`, `#quote-cta`) work correctly.
