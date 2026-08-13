# charcoal.vn Behaviors & Interactions

## 1. Sticky Navigation Header
- **Initial State**: Transparent/light background, normal logo size.
- **Scroll Threshold**: `window.pageYOffset >= 100`.
- **Scrolled State**: Adds `.sticky` class to `#navbar` wrap. Smooth hover transition on menu links.

## 2. Interactive Popup Modals
The site has 3 popup forms for inquiries:
1. `#zipo-form-popup` - Get Catalogue (Trigger: `data-target="#popup"`)
2. `#zipo-form-popup2` - Send Requirement (Trigger: `data-target="#popup2"`)
3. `#zipo-form-popup3` - Get Free Sample (Trigger: `data-target="#popup3"`)

### Interaction Details:
- **Opening**: Clicking buttons with `data-target` attribute displays overlay backdrop (`.zipo-form-content` within `display: block` layout). Also locks scrolling (`document.body.style.overflow = 'hidden'`).
- **Data binding**: The message textarea is automatically populated with the `data-name` attribute value of the trigger button (e.g. "I would like to receive the Catalogue, please contact me").
- **Closing**: Clicking the '×' close button (`.zipo-form-close-btn`) or clicking outside the modal content area on the backdrop closes the popup, resets form inputs, and restores scroll.
- **Submission Feedback**: Submit invokes `/Form/process.php` via AJAX. On success, displays confirmation message inside `.zipo-form-submission-message-box` and initiates a **15-second countdown timer** to automatically close the modal.

## 3. Hero Slider (Revolution Slider)
- **Controls**: Uranus style arrows (left and right), touch swiping support, automated transitions.
- **Background images**: Autoplay slides looping every 2000ms. Transition: `fade`.
- **Slides**:
  - Slide 1: `/admin/slidetruotanh/Slide-01_100.jpg`
  - Slide 2: `/admin/slidetruotanh/Slide-021_97.png`
  - Slide 3: `/admin/slidetruotanh/slide-031_83.png`
  - Slide 4: `/admin/slidetruotanh/Slide-05_87.jpg`
  - Slide 5: `/admin/slidetruotanh/gen-h-Slide-05-OK_86.jpg`

## 4. Quality Section Video
- **Behavior**: Direct HTML5 `<video>` player with `autoplay`, `muted`, `loop`, `playsinline` attributes.
- **Source**: `/theme/aboutus.mp4` type `video/mp4`.
- **Fallbacks**: Poster/background image `C:\Users\Admin\Desktop\thancui\thancui/admin/logocuahang/td_battay_2.jpg`.

## 5. Floating Contact Widget
- **Position**: Fixed bottom-left overlay (`bottom: 20px`, `left: 20px`).
- **Items**:
  - WhatsApp Us Now: links to `https://wa.me/84823659659`
  - Send an email: links to `mailto:charcoal@thaloca.com`
  - Call us now: links to `tel:+84823659659`
- **Animations**: Sequential button shaking (`.zipo-shake-animation` class toggled every 3 seconds across buttons 1, 2, and 3).
- **Responsive adjustment**: On mobile screen size (`max-width: 767px`), the text label hides, and buttons compress to 60x60px circles containing only icons.

## 6. Back to Top Button
- **Position**: Floating button at bottom-right (`#ut-floating-toTop` / `.toTop`).
- **Trigger**: Scrolls back up to anchor `#top`.
