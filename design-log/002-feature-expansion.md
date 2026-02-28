# Design Log 002: Feature Expansion

## Background
The user requested an expansion of the landing page to include more detailed services, separate project sections, testimonials, and an expanded footer.

## Proposed Changes

### 1. Specialized Services
**Current State:** Generic "Residential", "Commercial", "Renovation" cards.
**New State:** Add specific specialized services:
- **Plumbing**: Icon of wrench/water.
- **Electrical**: Icon of lightning/plug.
- **Welding**: Icon of torch/mask.
- **Interior Decor**: Icon of sofa/brush.
**Design:** Keep the grid layout, add these as new cards or a substructure. A 4-column grid (or 2x2 on mobile) below the main services would work well.

### 2. Projects Sections
**Current State:** Single "Recent Projects" grid.
**New State:**
- **Current Projects**: "Active Sites" section. Maybe show "In Progress" badges. Gallery grid.
- **Previous Projects**: "Completed Work" section. Standard portfolio grid.
**Media:** Since we don't have real photos, use placeholders or generate generic construction media (welding, wiring, etc.) if needed.

### 3. Testimonials
**Design:** Carousel or Grid of 3 cards.
- Content: Client Quote, Name, Role/Project.
- Style: Italic text, star rating (⭐⭐⭐⭐⭐).

### 4. Quote / Call to Action (CTA)
**Design:** A prominent, full-width "Get a Quote" section before the footer.
- Background: Primary Color (Yellow) or Dark Overlay.
- Text: "Ready to build your dream?"
- Button: "Request Consultation" (Links to contact form).

### 5. Expanded Footer
**Additions:**
- **Roadmap**: A visual timeline or list of upcoming company milestones (e.g., "2026: ISO Certification", "2027: Regional Expansion").
- **Quick Links**: Privacy Policy, Terms (placeholders).
- **Newsletter**: Simple email input.

### Tech Constraints
- Keep everything in `index.html` (Single Page Application feel).
- Use vanilla CSS Grid/Flexbox.
