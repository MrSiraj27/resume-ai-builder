# Design System Strategy: The Architect’s Blueprint

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Tailor"**

This design system is built to transform the sterile process of CV building into a high-end, editorial experience. We are moving away from the "standard SaaS dashboard" and toward a "Digital Atelier" aesthetic. The system prioritizes breathing room, intentional asymmetry, and tonal depth over rigid grids and harsh borders. 

By utilizing the **Montserrat** family's geometric authority alongside a sophisticated dark-mode palette, we create an environment that feels authoritative, premium, and calm. The goal is to make the user feel like their career is being curated, not just documented.

---

## 2. Colors & Surface Philosophy

The palette is rooted in deep obsidian tones, using a hierarchy of light rather than a hierarchy of lines.

### Palette Strategy
- **Base Layer:** `surface-container-lowest` (#0E0E0F) for the deep background.
- **Structural Layers:** `surface` (#131314) and `surface-container-low` (#1C1B1C) for primary content areas.
- **Accents:** The **Blue-to-Purple gradient** (Primary #ADC6FF to Secondary #DDB7FF) is used sparingly as a "light source" to guide the eye toward primary actions.

### The "No-Line" Rule
Traditional 1px solid borders are strictly prohibited for sectioning. Separation must be achieved through:
1.  **Tonal Shifts:** Placing a `surface-container-high` (#2A2A2B) card atop a `surface` (#131314) background.
2.  **Vertical Space:** Utilizing the spacing scale (specifically `20` and `24` tokens) to create clear mental models of content grouping.

### The "Glass & Gradient" Rule
Floating elements (modals, dropdowns) should utilize `surface-container-highest` (#353436) at 80% opacity with a `20px` backdrop-blur. This creates a "frosted obsidian" effect that feels integrated into the environment. Use subtle gradients on large surfaces (e.g., a 2% opacity primary-to-secondary gradient) to prevent "flat-black fatigue."

---

## 3. Typography: Editorial Authority

We use **Montserrat** (Display/Headline) and **Inter** (Body/UI) to balance character with readability.

*   **Display (Montserrat):** Set with `-0.02em` letter spacing and `Bold` weights. Used for hero section value propositions.
*   **Headlines (Montserrat):** `SemiBold`, used to anchor section starts.
*   **Body (Inter):** High legibility for long-form CV content.
*   **Labels (Inter):** Always `Medium` weight with `+0.05em` letter spacing, uppercase for a premium, architectural feel.

| Role | Font | Size | Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Display-LG** | Montserrat | 3.5rem | Bold | -0.02em |
| **Headline-MD** | Montserrat | 1.75rem | SemiBold | -0.01em |
| **Label-MD** | Inter | 0.75rem | Medium | 0.05em (All Caps) |
| **Body-MD** | Inter | 0.875rem | Regular | Normal |

---

## 4. Elevation & Depth: Tonal Layering

In this design system, elevation is a measurement of light, not height.

*   **The Layering Principle:** Depth is achieved by stacking. A CV preview pane should sit on `surface-container-low`, while the individual "Experience" cards sit on `surface-container-high`.
*   **Ambient Shadows:** For floating elements, use a "Ghost Shadow." 
    *   *Shadow:* `0px 20px 40px rgba(0, 0, 0, 0.4)`. 
    *   *Glow:* A 1px `outline-variant` (#424754) at 15% opacity acts as a subtle rim light on the top edge only.
*   **The Ghost Border Fallback:** If a border is required for input fields or buttons, use the `outline-variant` (#424754) at 20% opacity. It should be felt, not seen.

---

## 5. Components & UI Patterns

### Buttons
*   **Primary:** A gradient-fill (Blue-500 to Purple-500) with `on-primary` text. Apply a `primary-container` glow on hover (blur 15px, 20% opacity).
*   **Secondary:** `surface-container-highest` background with a subtle `outline-variant` rim.
*   **Tertiary:** Ghost style. No background, `primary` text color, becomes `surface-container-low` on hover.

### The "CV Canvas" (Unique Component)
Instead of standard cards, CV segments are treated as "Paper Layers."
*   **Style:** `surface-container-lowest` background with `xl` (0.75rem) roundedness.
*   **Separation:** Use Spacing Token `8` (2.75rem) between work history items rather than dividers.

### Input Fields
*   **Base:** `surface-container-low` (#1C1B1C).
*   **Interaction:** On focus, the border shifts to a 1px gradient (Blue to Purple) and the background lightens to `surface-container-high`.
*   **Typography:** Labels use `label-sm` in `secondary-text` (#A1A1AA).

### Chips & Tags
*   **Style:** Pill-shaped (`full` roundedness).
*   **Color:** `surface-container-highest` with `label-sm` text. Use for skills or "AI Suggested" keywords.

---

## 6. Do’s and Don'ts

### Do:
*   **Do** use 80px to 120px (Tokens `20`–`24`) for section padding to create a luxury feel.
*   **Do** use Framer Motion for "Staggered Entrance" animations (0.2s delay between list items).
*   **Do** use `inverse-surface` for high-contrast "Success" toasts.

### Don't:
*   **Don't** use pure #000000. It kills the depth of the dark-mode layers.
*   **Don't** use 1px solid lines to separate content; let the white space do the work.
*   **Don't** use standard "drop shadows" with grey colors. Use tinted, diffused glows that match the primary accent.
*   **Don't** crowd the interface. If a screen feels full, increase the container size or move content to a secondary layer.

---

## 7. Interaction Philosophy
Micro-interactions should feel "viscous." Transitions are not instant; they are smooth and intentional.
- **Hover States:** Instead of a sudden color change, use a `0.3s` ease-in-out transition for background-color shifts.
- **Active States:** Subtle scale-down (0.98) to mimic physical tactile feedback.
- **AI Feedback:** When the AI is generating text, use a shimmering gradient (the Blue-to-Purple accent) as a linear progress bar across the top of the input field.