# Design Log 008: Mobile-First & Services Article Overhaul

## Background
The current site is desktop-centric and uses a card/carousel system for services that doesn't provide enough depth. Most users access the site via mobile, requiring a mobile-first approach.

## Problem
1. CSS is not mobile-first, leading to layout issues on small screens.
2. Services are displayed as cards/carousels, which feels "thin".
3. The quotation section lacks options for specialized services like Electrical, Plumbing, and Welding.

## Design
### 1. Mobile-First CSS
- Default styles will target mobile (padding, font sizes, single-column grids).
- Media queries (`@media (min-width: 768px)` and `@media (min-width: 1024px)`) will layer on desktop enhancements.
- Remove `cursor: none` and custom cursor dependencies on mobile.

### 2. Services as Articles
- Create individual service pages in `services/` (e.g., `electrical.html`).
- On the home page, replace `#service-showcases` with a series of `<article>` sections.
- Each article will have:
    - Large featured image.
    - Heading and sub-heading.
    - Detailed description excerpt.
    - "Read More" link to the specific service page.
    - "Get Quote" button that anchors to the quote wizard with the service pre-selected.

### 3. Improved Quotation Section
- Update Step 1 to include: Commercial, Residential, Renovation, Electrical, Plumbing, Welding, Interior Decor.
- Add an "Other" option if users have a unique project.
- Improve the responsive layout of the `choice-grid` (2 columns on mobile instead of 1 or many).
- Sync `main.js` fallback rates with `api/engine.py`.

## Implementation Plan
### Phase 1: Content & Structure
1. Create `services/` directory.
2. Create HTML files for each major service (reusing a common template).
3. Refactor `index.html` structure for the services section.

### Phase 2: Mobile-First Styling
1. Identify all `grid-template-columns` and `flex` layouts.
2. Refactor `css/style.css` to use mobile-first breakpoints.
3. Optimize hero and section paddings for mobile.

### Phase 3: Quote Wizard Enhancements
1. Update HTML Step 1 with new service options.
2. Update `js/main.js` state management and calculation logic.
3. Improve CSS for the wizard steps on mobile.

## Examples
- **Article Style**:
```html
<article class="service-article">
    <div class="article-image">...</div>
    <div class="article-body">
        <h2>Electrical Engineering</h2>
        <p>Detailed description...</p>
        <div class="article-actions">
            <a href="services/electrical.html">View Service Details</a>
            <a href="#quoteWizard" class="btn">Get Estimate</a>
        </div>
    </div>
</article>
```

## Trade-offs
- **Longer Home Page**: Article sections take more vertical space than carousels. *Mitigation*: Use internal links and a "back to top" button.
- **Multiple Files**: Creating individual service pages increases file count. *Mitigation*: Keep them simple and consistent.
