# Design Log 001: Maushy Construction Website Initial Design

## Background
The user requires a website for "Maushy Construction", a construction company based in Kenya. The goal is a premium, modern, and aesthetically pleasing site.

## Problem
We need to establish a web presence that conveys trust, professionalism, and quality.

## Questions and Answers
- **Q:** Do we have existing brand assets?
  **A:** No, assumed not. We will create a text-based logo and use a "construction" color palette (e.g., Gold/Black/White).
- **Q:** What is the preferred tech stack?
  **A:** Vite + Vanilla JS + CSS for performance and simplicity/flexibility.

## Design
### Aesthetics
- **Core Colors:**
  - Primary: Construction Yellow/Gold (`#FFD700` or `#F4B400`)
  - Secondary: Dark Asphalt (`#1A1A1A` or `#2C3E50`)
  - Accent: White/Light Grey for text and backgrounds.
- **Typography:**
  - Headings: Bold, industrial (e.g., 'Oswald' or 'Montserrat').
  - Body: Clean sans-serif (e.g., 'Roboto' or 'Inter').

### Structure
1. **Hero Section:** High-impact image, bold headline ("Building Kenya's Future"), Call to Action ("Get a Quote").
2. **About Us:** Brief history and mission.
3. **Services:** Grid of services (Residential, Commercial, Renovation).
4. **Portfolio:** Gallery of projects (Placeholder images initially).
5. **Contact:** Form and map location (Nairobi).

## Implementation Plan
1. Initialize Vite project.
2. Setup folder structure: `src/assets`, `src/components` (logical), `src/styles`.
3. Create `index.html` with semantic structure.
4. Apply styles in `style.css`.
5. Add interactivity in `main.js`.

## Examples
- **Hero:** Full-screen background image with overlay text.
- **Nav:** Sticky transparent header turning solid on scroll.

## Trade-offs
- **Vanilla vs Framework:** Vanilla is chosen for "maximum flexibility" as per generic rules, and to avoid overhead for a simple landing page.
