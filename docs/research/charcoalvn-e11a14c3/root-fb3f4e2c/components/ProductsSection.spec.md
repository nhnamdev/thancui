# ProductsSection Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/ProductsSection.tsx`
- **Interaction model**: Grid of cards, zoom on hover with background overlay transitions.
- **Responsive**: 3 columns on desktop, 2 columns on tablet, 1 column on mobile.

## DOM Structure
- Header: "OUR PRODUCTS" centered title text with a thin grey line rule next to it.
- Grid wrapper: CSS Grid matching columns.
- Card wrapper:
  - Inside Box: absolute overlay, absolute image wrapper.
  - Box content: Card heading + "Read more" outline button.

## Card data
1. Wood Charcoal: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_wood_charcoal.png` (Link: `/wood-charcoal/`)
2. Sawdust Charcoal: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_sawdust_charcoal.jpg` (Link: `/sawdust-charcoal-1638/`)
3. Coconut Charcoal Briquettes: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_coconut_charcoal.png` (Link: `/coconut-charcoal-briquettes/`)
4. Binchotan - White Charcoal: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_binchotan_charcoal.jpg` (Link: `/binchotan-white-charcoal/`)
5. Household Biomass Fuel: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_biomass_fuel.png` (Link: `/household-biomass-fuel/`)
6. Bbq Grills & Accessories: `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/product_grill_accessories.png` (Link: `/bbq-grills-accessories/`)

## Interactions & Styling
- Spacing: equal margins, responsive gap.
- Aspect ratio of cards: rectangle (approx 3:2 height to width ratio or standard size).
- Card hover: Image scales up (`scale-105`), dark semi-transparent overlay fades in, "Read more" button shifts.
