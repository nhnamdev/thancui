# FormModals Specification

## Overview
- **Target file**: `src/components/sites/charcoalvn-e11a14c3/root-fb3f4e2c/FormModals.tsx`
- **Interaction model**: Modals displayed via page state hook. Submission mocks AJAX with 15s close timer.
- **Responsive**: Centered popup panel, fits mobile screens comfortably.

## DOM Structure
- 3 distinct forms (Catalogue, Requirement, Free Sample).
- Shared overlay background backdrop (clickable to close).
- Close button (X) inside.
- Inputs:
  - Full Name (required)
  - Business Name (required)
  - Phone Number (numeric validation)
  - Email (required, email format)
  - Leave Message (text area)
- Submission: Mocks dynamic sending state, then displays response + 15s auto-close countdown span.
