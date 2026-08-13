# NavigationHeader Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/NavigationHeader.tsx`
- **Interaction model**: Hover-driven dropdown menus + click-driven mobile slider menu + slide toggle search bar.
- **Responsive**: Switch from horizontal header menu (desktop) to hamburger mobile list overlay.

## DOM Structure
- Outer element: Sticky `<header>` wrapper (`sticky top-0 z-50 bg-white border-b border-[#eee]`).
- Brand Logo: Grid-15, linking to home, logo image `/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/nav_logo.jpg`.
- Desktop Nav menu: Horizontal list of links (Home, Products, Manufacturing Network, About us, Blog, FAQ) + submenus.
  - Submenu structure: absolute overlay dropdown lists on hover.
- Mobile Nav Menu: Slider pane triggered by hamburger icon.
- Search overlay: Toggle search input slide-down.

## Styling details
- Active link text color: Primary theme color (accent or dark `#111111`, border/indicator line-effect).
- Hover transition: 0.2s ease.
- Logo image: width ~180px on desktop.

## Behaviors
- Sticky state check: standard sticky positioning.
- Search icon: click toggles visibility of a text input area under the main header.
- Mobile menu: clicking hamburger toggles side navigation drawer.
