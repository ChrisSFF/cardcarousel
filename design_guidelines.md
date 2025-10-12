# Design Guidelines: Mobile Digital Business Card Application

## Design Approach
**Reference-Based Minimalist Approach**: Drawing inspiration from the user-provided examples and modern digital business card applications like Linq, Popl, and Mobilo. The design prioritizes extreme clarity, professional presentation, and intuitive mobile interactions.

## Core Design Principles
1. **Mobile-First Minimalism**: Every element must serve a purpose; no decorative clutter
2. **Touch-Optimized Interactions**: Large, clear touch targets with satisfying feedback
3. **Professional Elegance**: Sophisticated simplicity that works in high-stakes networking environments
4. **Instant Clarity**: Information hierarchy that communicates instantly

## Color Palette

**Light Mode (Primary)**
- Background: 240 5% 98% (off-white)
- Card Surface: 0 0% 100% (pure white)
- Text Primary: 220 15% 15% (deep charcoal)
- Text Secondary: 220 10% 45% (medium gray)
- Border/Divider: 220 8% 88% (light gray)
- Accent: 215 90% 55% (professional blue - for buttons/links)

**Dark Mode**
- Background: 220 15% 8% (deep charcoal)
- Card Surface: 220 12% 12% (elevated dark)
- Text Primary: 0 0% 98% (off-white)
- Text Secondary: 220 8% 65% (light gray)
- Border/Divider: 220 10% 22% (dark border)
- Accent: 215 80% 65% (lighter blue for dark backgrounds)

**QR Code Treatment**
- Always use high contrast: pure black on white background
- 20px padding around QR code minimum
- Rounded corners (8px) on QR container for visual consistency

## Typography

**Font Stack**
- Primary: 'Inter', system-ui, -apple-system, sans-serif
- Alternative if needed: 'SF Pro Display' for iOS feel

**Hierarchy**
- Name Display (Card): text-2xl (24px), font-semibold, tracking-tight
- Company Title: text-sm (14px), font-medium, text-secondary
- Contact Labels: text-xs (12px), font-medium, uppercase, tracking-wide, text-secondary
- Contact Values: text-base (16px), font-normal
- Promotional Text: text-lg (18px), font-medium
- Button Text: text-sm (14px), font-semibold

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Card padding: p-8
- Section spacing: space-y-6
- Element spacing: gap-4
- Touch targets: min-h-12 (48px minimum)

**Card Dimensions**
- Max width: 380px (optimal for mobile viewing)
- Aspect ratio: Approximately 1.6:1 (business card proportions)
- Rounded corners: rounded-2xl (16px)
- Shadow: Custom shadow-xl with subtle glow for elevation

**Container Strategy**
- Center all cards: flex items-center justify-center min-h-screen
- Safe area padding: px-4 for breathing room
- Max container width: max-w-md (448px)

## Component Library

### Business Card (Front)
- **Structure**: Vertical stack with logo top, QR center, name bottom
- **Logo Area**: h-12 to h-16, object-contain, centered
- **QR Code**: 200x200px base size, responsive (w-48 to w-56)
- **Name**: Centered below QR, with subtle spacing (mt-6)
- **Card Surface**: White/dark elevated with shadow, rounded-2xl
- **Swipe Indicators**: Subtle dots at bottom (h-2 w-2, rounded-full)

### Business Card (Back - Promotional)
- **Background**: Can use brand gradient or solid accent color
- **QR Code**: Maintained white background for scannability
- **Promo Text**: Bold, clear messaging (text-lg to text-xl)
- **Voucher Code**: Monospaced font, large, copyable (text-2xl, font-mono)
- **Visual Treatment**: Higher contrast for attention-grabbing

### Contact Details Page
- **Header Section**: Profile photo (w-24 h-24, rounded-full), name, company
- **Info Grid**: Two-column layout on mobile when space allows
- **Icons**: Use Heroicons outline style, w-5 h-5, text-accent
- **Action Button**: Primary CTA (Download Contact), full-width on mobile, rounded-lg, py-3
- **Links**: Interactive with touch feedback, min-h-12 for easy tapping

### Navigation & Interaction
- **Swipe Gesture**: Smooth transitions, 300ms ease-in-out
- **Flip Animation**: 3D rotation (rotateY), 600ms duration, preserve-3d perspective
- **Button States**: Active state with scale-95 transform, bg opacity change
- **Loading States**: Subtle skeleton screens or spinners when generating vCard

## Animations

**Card Swipe Transition**
- Transform: translateX with spring physics feel
- Duration: 300ms
- Easing: ease-out

**Card Flip Animation**
- Transform: rotateY(180deg)
- Duration: 600ms
- Easing: ease-in-out
- Maintain backface-visibility: hidden

**Micro-interactions**
- Button press: scale-95, 100ms
- QR code load: fade-in, 200ms
- Link tap: subtle color shift, 150ms

**Animation Principle**: Use sparingly, only for state changes and direct user actions

## Images

### Required Placeholders
1. **Company Logos** (3): Simple SVG placeholders, aspect ratio ~3:1, monochrome or two-tone
   - Swiss Founders Fund: SFF letters or minimal icon
   - Deskimo: Desk/workspace icon
   - GuestReady: House/hospitality icon

2. **Profile Photo**: Circular crop, 400x400px minimum, placed in contact details page and vCard

3. **QR Codes**: Generated dynamically, always black on white, no logo overlay for maximum scannability

### Image Treatment
- All images: object-contain for logos, object-cover for profile
- Profile photo: Subtle border (border-2, border-gray-200/dark)
- Logos: Maintain transparency, centered horizontally

## Mobile-Specific Considerations

**Touch Interactions**
- All interactive elements: min 44x44px (tap-target-compliant)
- Cards: Touch-and-drag enabled for swipe
- Flip trigger: Tap anywhere on card (except buttons)

**Viewport Management**
- Fixed height for card area: min-h-screen with flex centering
- Safe area insets: env(safe-area-inset-*) for notched devices
- Prevent zoom on inputs: font-size minimum 16px

**Performance**
- Use transform for animations (GPU-accelerated)
- Lazy load QR codes off-screen
- Minimal DOM manipulation during swipes

## Accessibility

- ARIA labels for all interactive elements
- Screen reader announcements for card changes
- Focus management for keyboard navigation (desktop fallback)
- High contrast mode support
- Reduced motion preference: disable flip/swipe animations
- Alt text for all logos and profile photo

## Responsive Behavior

While mobile-first, ensure desktop viewing is pleasant:
- Desktop: Cards centered, max-w-md, shadow for elevation
- Tablet: Similar to mobile but more generous spacing
- Mobile: Full optimization, touch gestures primary input