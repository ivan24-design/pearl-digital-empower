# Implementation Plan: Pearl Technologies Limited Corporate Website

Building a modern corporate website for Pearl Technologies Limited (IT company in Uganda). The project involves a multi-page structure with sophisticated UI features, product/course catalogs, and interactive elements.

## Scope Summary
- **Primary Goal:** Professional IT corporate website following Uganda flag colors (Golden Yellow, Black, White).
- **Core Pages:** Home, About, Services (extensive list), Courses, Shop, Portfolio, Blog, Careers, Support, Contact, Client Portal.
- **Key Features:** Animated hero, service cards, interactive portfolio, product/course catalogs, floating contact buttons, light/dark mode.
- **Non-Goals:** Real backend persistence (Supabase), real payment processing (simulated/mocked), actual functional Admin Dashboard (mocked UI only).

## Assumptions & Open Questions
- **Assumption:** Since Supabase is not available, all data (services, courses, products) will be stored in static local files or constants.
- **Assumption:** "Client Portal" and "Admin Dashboard" will be interactive UI prototypes without real-time data persistence.
- **Question:** Should "Shop" include a full checkout flow or just lead to an inquiry/WhatsApp button? (Plan: Mocked checkout/cart for UX).

## Affected Areas
- **Frontend:**
  - `src/components`: UI components (Cards, Navbar, Footer, Hero, Layout).
  - `src/pages`: Individual route implementations for all 11+ sections.
  - `src/constants`: Static data for Services, Courses, Products, and Portfolio items.
  - `src/hooks`: Search and filtering logic for shop/courses.
- **Styles:** `src/index.css` for custom Uganda flag color palette and animations.

## Ordered Phases

### Phase 1: Foundation & Theming
- Update `tailwind.config.ts` (or `index.css` variables) with specific hex codes:
  - Primary: `#FFC107` (Golden Yellow)
  - Secondary: `#121212` (Black)
  - Accent: `#444444` (Dark Gray)
- Setup React Router for the extensive page list.
- Implement Global Navigation (Navbar with dropdowns) and Footer.

### Phase 2: Home Page & Layout
- Build Animated Hero section with floating tech icons.
- Implement Welcome Section, "Why Choose Us", and Animated Counters.
- Create common `PageLayout` component.

### Phase 3: Content-Heavy Pages (Services & Courses)
- Implement `Services` page with categorized cards (Networking, Web Dev, CCTV, etc.).
- Implement `Courses` page with categorization (Beginner, Intermediate, Advanced) and search.
- Use static data arrays for all items listed in requirements.

### Phase 4: Commerce & Portfolio (Shop & Gallery)
- Build `Shop` page with category filtering and product cards.
- Implement a basic `ShoppingCart` using local state.
- Create `Portfolio` page with filtering (Screenshots provided in request).

### Phase 5: Support, Careers, & Contact
- Build `Contact` page with Google Maps embed and multi-channel contact info.
- Build `Support` (FAQ, Knowledge Base) and `Careers` (Job listings).
- Add floating WhatsApp and Call buttons.

### Phase 6: Portals & Interactivity (Mocked)
- `Client Portal` login and dashboard UI.
- `Admin Dashboard` UI for managing content.
- Final polish: Dark mode toggle, loading screen, and SEO metadata.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Scaffold routing and theme.
2. frontend_engineer — Build Home, Services, and Courses (Content focus).
3. frontend_engineer — Build Shop, Portfolio, and Portals (Interactivity focus).

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1-6
- **Scope:** 
  - Install `lucide-react`, `framer-motion`, and `react-router-dom`.
  - Implement the "Uganda Flag" theme in `index.css` using the specified hex codes.
  - Build out all pages listed in the requirements.
  - Use the provided CEO image (`1781641083467_ceo.png`) in the About/Meet the Team section.
  - Use the design asset (`1781641059587_ChatGPT_Image_Jun_16__2026__10_01_43_PM.png`) for background/hero inspiration.
  - Ensure all 12 service categories and 3 course levels are fully populated with the provided list of items.
  - Implement the Shop with a local state cart.
  - Add floating WhatsApp (+256741403372) and Call buttons.
- **Files:** `src/App.tsx`, `src/index.css`, `src/pages/*`, `src/components/*`.
- **Depends on:** none
- **Acceptance criteria:**
  - Responsive design across mobile/desktop.
  - All requested pages are accessible via the Navbar.
  - Hero section has floating animation.
  - Shop and Courses have working search/filter.
  - Contact form exists (visual only).
  - Floating buttons stay fixed on scroll.
