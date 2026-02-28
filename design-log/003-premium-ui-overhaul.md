# Design Log 003: Premium UI/UX Overhaul

## Problem
The current design is "boring" and the hero image is "unconvincing". The site lacks the "wow" factor expected of a top-tier construction firm.

## Design Vision: "Industrial Luxury"
We will pivot to a design language that screams **strength, precision, and modernity**.

### 1. Visual Identity
- **Typography**: Switch to a powerful pairing.
    - **Headings**: `Syne` or `Oswald` (Extra Bold, Uppercase) - for massive, structural impact.
    - **Body**: `Outfit` or `Manrope` - clean, geometric sans-serif.
- **Color Palette**:
    - **Background**: Deep "Gunmetal" Grey (`#121212`) or "Rich Black" (`#0a0a0a`) for sections.
    - **Primary**: "Safety Yellow" evolved to "Metallic Gold" (`#D4AF37`) or a vibrant "Electric Orange" (`#FF4D00`).
    - **Accent**: Concrete Grey (`#8c8c8c`).

### 2. Major Component Redesigns

#### Hero Section
- **Concept**: "Immersive Scale".
- **Image**: Low-angle, cinematic shot of a structure rising into the sky. Darker, moodier.
- **Effect**: Parallax scrolling or a slow zoom effect.
- **Text**: Massive size (e.g., `font-size: 5rem+`), overlapping with the image or having a transparent text knockout effect.

#### Specialized Services ("Attention Grabber")
- **Layout**: Switch to a **Bento Grid** (Masonry-style) or **Hover-Expand Cards**.
- **Style**: Dark cards with neon/bright borders on hover. Icons become large and central.
- **Animation**: Cards slide in from bottom on scroll.

#### Project Gallery
- **Layout**: "Broken Grid" or Asymmetrical layout to feel designed, not templated.
- **Interaction**: Image zoom on hover, title reveals from bottom.

### 3. Micro-Interactions
- **Scroll Reveal**: Elements fade in and move up as the user scrolls.
- **Buttons**: Magnetic effect or "fill on hover" animation.
- **Cursor**: Custom cursor (circle follower) to add a premium touch.

## Implementation Plan
1.  **Assets**: Generate new Hero Image (Cinematic, Dusk, Nairobi).
2.  **CSS**: Complete rewrite of `style.css` variables and core layouts.
3.  **JS**: Add `IntersectionObserver` for scroll animations.
