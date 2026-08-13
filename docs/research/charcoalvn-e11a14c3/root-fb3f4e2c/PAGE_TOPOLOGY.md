# charcoal.vn Page Topology

## Homepage Structure Breakdown

From top to bottom, the homepage consists of:

### 1. Top Header (`TopHeader`)
- **Type**: Block layout, hides on tablet and mobile.
- **Content**: Language flag switcher buttons, contact info (Email, Phone).
- **Z-Index**: Above main content but scrollable.

### 2. Main Navigation Header (`NavigationHeader`)
- **Type**: Sticky header overlay.
- **Content**: Left brand logo, Right main menu items + dropdown sub-menus, search icon button.
- **Interactions**: Sliding search form slide-down, mobile hamburger menu opening, dropdown hover triggers.

### 3. Hero Slideshow (`HeroSlider`)
- **Type**: Sliding background banner.
- **Content**: 5 full-width images looping sequentially, fade transition.

### 4. About Us Introduction Section (`AboutSection`)
- **Type**: Centered text layout section.
- **Content**: Long descriptive text block, "About us" link button, "Get Catalogue" modal trigger button.

### 5. Products Grid (`ProductsSection`)
- **Type**: 3-column category grid (6 cards total).
- **Cards**:
  1. Wood Charcoal (Link: `/wood-charcoal/`, background: `/admin/sanpham/Longan_charcoal_vietnam.png`)
  2. Sawdust Charcoal (Link: `/sawdust-charcoal-1638/`, background: `/images/product/product_category_s1638.jpg`)
  3. Coconut Charcoal Briquettes (Link: `/coconut-charcoal-briquettes/`, background: `/admin/sanpham/d%E1%BB%ABa%20ava.png`)
  4. Binchotan - White Charcoal (Link: `/binchotan-white-charcoal/`, background: `/images/product/product_category_s1640.jpg`)
  5. Household Biomass Fuel (Link: `/household-biomass-fuel/`, background: `/admin/sanpham/Ph%C3%B4i.png`)
  6. Bbq Grills & Accessories (Link: `/bbq-grills-accessories/`, background: `/images/product/product_category_s1649.png`)
- **Interactions**: Image scale zoom, dark tint overlay fade, custom "Read more" buttons on hover.

### 6. Quality & Supply Capability Section (`QualitySection`)
- **Type**: Split 2-column flexbox/grid section.
- **Left Column**: Autoplay loop HTML5 video.
- **Right Column**: Title "QUALITY", 3 icon list items: QUALITY (truck icon), SUPPLY CAPABILITY (archive icon), LONG-TERM PARTNERSHIP (users icon).

### 7. Blog Posts Grid (`BlogGrid`)
- **Type**: 5-column post row layout.
- **Content**: Post thumb image, Title link, hover zoom card transition, "Get Catalogue" button at bottom.

### 8. Follow Us Social Section (`SocialSection`)
- **Type**: Parallax/fixed background container with overlay tint.
- **Content**: Title "Follow us on Social media", links to YouTube, Facebook, Tiktok.
- **Background Image**: `/theme/bgfollow.jpg`

### 9. Footer Widgets & Copyright (`Footer`)
- **Type**: 3-column responsive grid layout + Sub-footer copyright row.
- **Widgets**:
  - Column 1: Widget logo, intro text.
  - Column 2: Working time list.
  - Column 3: Contact info address details.

### 10. Form Modals & Popups (`FormModals`)
- **Type**: Fixed overlays, z-index: `999999`.
- **Modals**: Get Catalogue form, Requirements form, Free Sample form.

### 11. Floating Widgets (`FloatingContact`, `BackToTop`)
- **Type**: Fixed overlay buttons.
- **Bottom Left**: Sequential shaking communication buttons (WhatsApp, Email, Call).
- **Bottom Right**: Scroll back-to-top button.
