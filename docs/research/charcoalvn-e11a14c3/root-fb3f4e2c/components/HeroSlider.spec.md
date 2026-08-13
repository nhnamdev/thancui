# HeroSlider Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/HeroSlider.tsx`
- **Interaction model**: Auto-rotating slideshow with fade effect, looping every 4000ms. Has left/right navigation arrows.
- **Responsive**: Main content scales full-width.

## DOM Structure
- Main container: `relative overflow-hidden w-full h-[300px] md:h-[548px] bg-black`
- Slides: Map of slide items absolute positioned.
- Left/Right arrows: Absolute overlay elements.

## Slide details
- Autoplay: true, interval 4000ms.
- Slides array:
  - Slide 1: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-01.jpg`
  - Slide 2: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-02.png`
  - Slide 3: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-03.png`
  - Slide 4: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-04.jpg`
  - Slide 5: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-05.jpg`
- Transitions: fade with opacity.
- Navigation arrows: hover effects (opacity increases).
