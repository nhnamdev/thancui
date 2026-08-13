# QualitySection Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/QualitySection.tsx`
- **Interaction model**: Auto-playing video loop on the left, bullet information on the right.
- **Responsive**: 2-column flexbox on desktop, stacks vertically on mobile.

## DOM Structure
- Split layout: Left column contains the `<video>` element, right column contains info blocks.
- Left column:
  - Container with a fallback background image (`/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/quality_bg_fallback.jpg`).
  - Native HTML5 `<video>` autoplaying, loop, muted, playsinline.
- Right column:
  - Title: "QUALITY"
  - 3 items with circular icon containers and text list description:
    1. QUALITY: Truck icon (`fa-truck`), raw materials, production specs, quality control.
    2. SUPPLY CAPABILITY: Archive icon (`fa-archive`), product portfolio, stable sourcing, OEM.
    3. LONG-TERM PARTNERSHIP: Users icon (`fa-users`), customer support, transparency, trust.

## Styling details
- Background: Black/Dark theme section (`bg-[#151515]`, text white).
- Icons: white circles, dark background or colored icon inside a circular container.
- Bullet points: List items hover effect (scale thumbs-up icon or general shift).
- Video: Fits column height.
