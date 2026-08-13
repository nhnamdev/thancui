# AboutSection Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/AboutSection.tsx`
- **Interaction model**: Button click triggers the catalogue modal popup.
- **Responsive**: Standard text flow.

## DOM Structure
- Main container: `.grid-container` matching design margin/padding.
- Content:
  - Heading: "THALOCA | Vietnam Charcoal Manufacturer, Exporter, EOM supplier" (font size 46px or responsive).
  - Main descriptive paragraph.
  - Buttons container:
    - Button 1: "About us" (Link to `/about-us/`, sitemap icon)
    - Button 2: "Get Catalogue" (Triggers catalogue modal window, download icon)

## Styling details
- Background: transparent / light.
- Spacing: padding-top: 80px, padding-bottom: 40px.
- Button styles: custom animated buttons. Hover effects with scale/slide transition.
- Red color accent: `#dd3333` (used for elements / highlights).
- Bullet text: centered, readable size.
