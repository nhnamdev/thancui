# TopHeader Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/TopHeader.tsx`
- **Interaction model**: Static with language redirects.
- **Responsive**: Hides on tablet and mobile (`hidden md:block`).

## DOM Structure
- Outer container: `div` with black background (`bg-[#0c0c0c]`) and border-bottom.
- Inner wrapper: `.grid-container` matching max-width.
- Layout: Flexbox aligning items between left and right.
- Left/Right elements: Language selectors (Korean, Japanese, Arabic, English) with small country flag icons and labels, plus contact items (envelope and phone icons with text).

## Styling & Layout Details
- Background: `#0c0c0c`
- Height: `40px` (or fitting content)
- Text color: `#a6a6a6` (hover: `#ffffff`)
- Fonts: Raleway 13px, uppercase or normal.
- Flags: images size 16x16px or 24x24px, display inline.

## Assets
- Flags downloaded locally:
  - `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_korea.png`
  - `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_japan.png`
  - `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_arabic.png`
  - `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/flag_english.png`
