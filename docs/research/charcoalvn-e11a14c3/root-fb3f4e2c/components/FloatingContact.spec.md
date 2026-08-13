# FloatingContact Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/FloatingContact.tsx`
- **Interaction model**: Toggles shake animation sequentially across 3 buttons every 3 seconds. Hover zooms buttons.
- **Responsive**: On desktop, shows labels (WhatsApp us now, Send an email, Call us). On mobile (`max-width: 767px`), shrinks to circular buttons showing only icons.

## DOM Structure
- Container: fixed position `bottom: 20px`, `left: 20px`, `flex flex-col gap-[10px] z-[999999]`.
- Buttons:
  1. WhatsApp: Link to `https://wa.me/84823659659` (Icon: `fab fa-whatsapp`). Colors: Green gradient (`bg-gradient-to-b from-[#3ad66e] to-[#10963b]`).
  2. Email: Link to `mailto:charcoal@thaloca.com` (Icon: `far fa-envelope`). Colors: Red gradient (`bg-gradient-to-b from-[#ff3b30] to-[#b8140c]`).
  3. Call: Link to `tel:+84823659659` (Icon: `fas fa-phone-volume`). Colors: Maroon gradient (`bg-gradient-to-b from-[#a62424] to-[#610d0d]`).

## Interactions & Styling
- Seq shake animation: cycles active index 0, 1, 2, adding `.zipo-shake-animation` class.
- Hover scales button slightly (`scale-104`).
- Mobile: circular layout with icon only (`w-[60px] h-[60px] rounded-full justify-center`).
