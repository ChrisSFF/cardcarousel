# Digital Business Card Application

## Overview

A mobile-first digital business card application that allows users to share their professional contact information through interactive, flippable cards. The application features an infinite stack of swipeable business cards for different companies/roles, each with QR codes for easy sharing and promotional content on the reverse side. Built with React, TypeScript, and Express, the app emphasizes minimalist design principles inspired by modern digital business card platforms like Linq, Popl, and Mobilo.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Component System**: Shadcn/ui components built on Radix UI primitives, providing accessible and customizable UI elements. The design system uses the "new-york" style variant with Tailwind CSS for styling.

**Routing**: Wouter for lightweight client-side routing with multi-person support:
- `/` - Redirects to `/chris` (default person)
- `/:person` - Card stack page for a specific person (e.g., `/chris`, `/reem`)
- `/:person/:cardId` - Contact detail page with person context (e.g., `/chris/sff`)

**State Management**: TanStack Query (React Query) for server state management, with custom query client configuration for API requests. Local component state managed with React hooks.

**Animation**: Framer Motion for card flip animations and swipe-to-dismiss transitions in the infinite card stack, providing smooth, gesture-based interactions optimized for mobile devices.

**Design System**: 
- Mobile-first approach with touch-optimized interactions
- Tailwind CSS with custom HSL color variables for theming
- Support for light and dark modes
- Custom design tokens defined in CSS variables
- Inter font family for typography
- Responsive breakpoint at 768px for mobile detection

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Structure**: RESTful API with a single endpoint:
- `POST /api/vcard` - Generates and downloads vCard files from contact information

**Development Setup**: Custom Vite middleware integration for development mode, serving the React application through Express in production.

**Error Handling**: Centralized error handling middleware that catches and formats errors with appropriate HTTP status codes.

**Data Storage**: Currently using in-memory storage (`MemStorage` class) for user data. The architecture supports easy swapping to database-backed storage through the `IStorage` interface pattern.

### Data Architecture

**Schema Validation**: Zod schemas for runtime type validation:
- `businessCardSchema` - Card data including person identifier, company, logo, contact info, and optional promotional content
- `contactInfoSchema` - Personal contact information
- `vCardRequestSchema` - vCard generation requests

**Type Safety**: TypeScript types generated from Zod schemas ensure type consistency across client and server.

**Multi-Person System**: The application supports multiple people, each with their own set of business cards:
- Each `BusinessCard` includes a `person` field (e.g., "chris", "reem") for organization
- Contact information organized in `contactInfoByPerson` record for easy lookup
- Helper functions: `getCardsByPerson(person)` filters cards, `getContactInfo(person)` retrieves contact data
- QR codes generate person-specific URLs: `/{person}/{cardId}` (e.g., `/chris/sff`)
- Each person's cards are isolated - visiting `/chris` shows only Christian's cards, `/reem` shows only Reem's cards

**Current People and Cards**:
- **Christian Mischler** (`/chris`):
  - Swiss Founders Fund (Partner)
  - Deskimo (Co-Founder)
  - GuestReady (Co-Founder & Chairman)
  - RentalReady (Co-Founder & Chairman)
  
- **Reem Al Khatib** (`/reem`):
  - Yield Properties (Founder & CEO) - Logo styled with brand colors: rgb(26, 26, 26), League Spartan font
  - Yield Properties Crypto (Founder & CEO) - 15min free consultation
  - Yield Interiors (Founder & CEO) - Custom logo image
  
- **Patrick Degen** (`/patrick`):
  - Swiss Founders Fund (Partner)
  - Propera (Co-Founder) - AI-Powered Drone Technology, black background promo card
  - GuestReady (Co-Founder & CFO) - Voucher code: FRIENDOFPATRICK
  - RentalReady (Co-Founder & CFO)

**Data Flow**: Static data defined in `client/src/data/cards.ts` containing business cards and contact information organized by person. In production, this would be replaced with API-fetched data.

### External Dependencies

**UI Framework Dependencies**:
- Radix UI - Comprehensive set of unstyled, accessible UI primitives (@radix-ui/react-*)
- Tailwind CSS - Utility-first CSS framework for styling
- class-variance-authority - Type-safe variant styling
- Framer Motion - Animation library for card interactions
- qrcode.react - QR code generation for sharing functionality

**Development Tools**:
- Vite - Fast development server and build tool
- TypeScript - Static type checking
- PostCSS with Autoprefixer - CSS processing

**Database Setup** (Configured but not actively used):
- Drizzle ORM - Type-safe SQL query builder
- @neondatabase/serverless - Serverless Postgres driver for Neon
- Connection configured through `DATABASE_URL` environment variable
- Migration system ready via drizzle-kit

**Backend Dependencies**:
- Express.js - Web application framework
- date-fns - Date utility library for vCard timestamp formatting
- connect-pg-simple - PostgreSQL session store (configured for future use)
- axios - HTTP client for fetching profile photos to embed in vCards

**Build and Deployment**:
- esbuild - Fast JavaScript bundler for server code
- tsx - TypeScript execution engine for development

**Design Philosophy**: The application follows a "reference-based minimalist approach" emphasizing professional elegance, instant clarity, and touch-optimized interactions. Every UI element serves a functional purpose with no decorative clutter, suitable for high-stakes networking environments.

### Performance Optimizations

**Image Optimization**: Profile photos converted to WebP format for 50-70% file size reduction:
- Christian's profile: 34KB JPG → 17KB WebP (50% smaller)
- Reem's profile: 521KB JPG → 157KB WebP (70% smaller)
- Patrick's profile: 102KB JPG → 37KB WebP (64% smaller)
- Images use `<picture>` element with WebP source and JPEG fallback for browser compatibility

**Loading Strategy**:
- Loading spinner appears instantly on app startup (prevents blank white screen)
- Font loading uses `display: swap` to show text immediately with system fonts, then swap to Inter when loaded
- Person-specific resource preloading: Dynamic script detects URL path and preloads relevant profile photo and logo
  - `/chris` path: Preloads profile.webp and sff-logo.png
  - `/reem` path: Preloads reem-profile.webp and yield-interiors-logo.jpeg
- Lazy loading for non-critical images (cards below the fold)

**First Paint Performance**:
- Critical resources preloaded based on current route
- CSS-in-JS minimized to reduce render-blocking
- Optimized for mobile web app usage (fast load when saved to home screen)

### Card Stack Implementation

**Infinite Swipeable Stack**: BusinessCardFlip components displayed in an infinite loop using Framer Motion animations:
- **Stack Display**: Shows 2 cards at once (top card + next card slightly behind for depth effect)
- **Swipe Animation**: Top card exits via drag gesture, moves to bottom of array for infinite cycling
- **Flip Animation**: 3D CSS transform with backface-visibility for card flip effect
- **Navigation**: QR code and "View Contact Details" button both navigate to contact details page without triggering flip

**Key Technical Solutions**:
1. **Clickable Navigation** (Added for usability):
   - QR code div and "View Contact Details" button both navigate to contact details page
   - Use `handleNavigateToContact` with `stopPropagation()` to prevent flip animation
   - Proper TypeScript typing with `React.MouseEvent<HTMLDivElement | HTMLButtonElement>`
   - Memoized timestamp ensures QR codes don't flicker, used only for external scans
   - In-app navigation uses clean paths without query parameters

2. **Rotation-Based Face Rendering**: Only one card face visible at any time during flip animation
   - Uses Framer Motion's `onUpdate` callback to track rotation angle in real-time
   - `showFront = rotationY < 90` - front visible when rotation less than 90 degrees
   - `showBack = rotationY > 90` - back visible when rotation exceeds 90 degrees
   - Ensures clean flip transition with no overlap between front and back faces
   - Ensures Playwright test compatibility and accessibility (only active face in visible DOM)

3. **Render Version Counter**: Forces complete component remount after swipes
   - Incremented in key: `key={${card.id}-${index}-${renderVersion}}`
   - Prevents state bleed between card positions
   - Critical for 2-card stacks where both cards always in visible array

3. **Dynamic Visible Cards**: `cardsToShow = exitDirection !== 0 ? 1 : MAX_VISIBLE_CARDS`
   - During swipe: only exiting card rendered (prevents ghost cards)
   - After swipe: 2 cards rendered (stack effect)

4. **Flip State Reset**: `useEffect(() => { setIsFlipped(false); }, [card.id, isActive])`
   - Resets flip when card changes position or becomes active
   - Ensures cards return to front (QR code) side when cycling back

**Animation Timing**: 300ms swipe exit + state updates ensure clean transitions without visual artifacts

### iOS Native Contacts Integration

**vCard Format**: The application generates iOS-compatible vCard 3.0 files with the following optimizations:

- **Profile Photos**: Base64-encoded JPEG images embedded directly in vCard using `PHOTO;ENCODING=b;TYPE=JPEG:` format
  - Photos are fetched from URLs, converted to base64, and embedded with proper line folding (75 characters max per line)
  - Continuation lines use leading space character as required by vCard 3.0 spec
  - URL-based photos (`PHOTO;VALUE=URL:`) are NOT used as iOS ignores them completely
  
- **Contact Fields**: Properly formatted for iOS Contacts app
  - Company: `ORG:` field maps to Company field in iOS
  - Website: `URL;TYPE=WORK:` maps to URL field
  - LinkedIn: `X-SOCIALPROFILE;TYPE=linkedin:` appears in Social Profiles section
  - WhatsApp: Custom label format `item1.TEL` + `item1.X-ABLabel:WhatsApp`
  
- **Connection Notes**: Timestamp and location information included in `NOTE:` field with proper escaping of special characters
  - Format: "Connected on [date/time] in [location]"
  - Special characters are escaped (`\\` for backslash, `\\n` for newline)
  - iOS may not always display notes due to privacy restrictions, but they are properly formatted

- **Device Detection**: 
  - iOS devices: Uses data URI (`data:text/vcard;charset=utf-8,...`) to open native Contacts app
  - Other devices: Downloads `.vcf` file for manual import

### Privacy & Security

**Search Engine Protection**: The application implements comprehensive protection against indexing to prevent sensitive contact information from being publicly discoverable:
- **Meta Tags**: HTML head includes `noindex`, `nofollow`, `noarchive`, and `nosnippet` directives for all major search engines (Google, Bing, DuckDuckGo, Yahoo)
- **Robots.txt**: Blocks all web crawlers including AI/LLM-specific bots (GPTBot, CCBot, Claude-Web, Google-Extended, anthropic-ai, cohere-ai, PerplexityBot, Bytespider, etc.)
- **Scope**: Protection applies to both the card stack (QR code) page and all contact details pages
- **Purpose**: Prevents organic exposure of personal contact information through search engines and AI training data collection