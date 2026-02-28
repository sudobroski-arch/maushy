# Design Log 007: Logo-Centric Hierarchy Realignment

## Problem
The previous refinement made the Hero typography too aggressive, competing with and overshadowing the logo. The USER has explicitly stated: "No other part should stand out in terms of font, size and color than the logo."

## Design Strategy: "Absolute Anchor"
We will invert the current hierarchy. The logo will become the most visually powerful element, while the Hero text will be styled to support it.

### 1. Logo Dominance (The Peak)
- **Size**: Increase the logo font-size significantly (e.g., `2.5rem` or more) to ensure it is the largest single text element by weight and visual mass.
- **Color**: Reserve the most vibrant version of the "Maushy Gold" (`#FFD700`) and the strongest gradients EXCLUSIVELY for the logo.
- **Visual Weight**: Use a more complex, multi-layered filter (glow + shadow) to give it a 3D structural presence.

### 2. Hero Typography (The Subordinate)
- **Scale Down**: Reduce the massive `10rem` headline to a more sophisticated, architectural scale (e.g., `clamp(3rem, 6vw, 5rem)`).
- **Color De-saturation**: Shift Hero text to a high-quality off-white/grey (`#e0e0e0`) to let the gold of the logo pop.
- **Outline Usage**: Utilize more outlined text for the Hero titles to reduce their visual "mass" compared to the solid, bold logo.

### 3. Layout Realignment
- **Whitespace**: Center the brand identity as the starting point of the eye's journey.
- **Interaction**: The only element with a constant "pulse" or active color glow will be the logo.

## Implementation Steps
1.  **Global CSS Update**: Define a `title-scale` that is strictly less than the `logo-scale`.
2.  **Logo Refresh**: Implement the "Supreme Logo" styles.
3.  **Hero Adjustment**: Tweak `hero.css` to subordinate the big headlines.
