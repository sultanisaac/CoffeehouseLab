# Coffeehouse Lab — Brand Transformation & Implementation Plan

> **Document Version:** 1.0.0  
> **Target Branch:** `v0`  
> **Brand Guidelines Reference:** [`Implementation/BRANDING.md`](file:///e:/GitHub%20(sultan.isaac26@gmail.com)/CoffeehouseLab/Implementation/BRANDING.md)  
> **Scope:** Full-site rebranding from *FreeNow Bakery & Ice Cream* to **Coffeehouse Lab** across 8 core public pages and global layout components.

---

## 1. Executive Summary & Rebranding Vision

### 1.1 The Shift
* **Former Identity:** *FreeNow Bakery & Ice Cream* — local bakery, soft ice cream, sweet breads, red/gold aesthetic (`#A60A0C` / `#C8A36E`), and tagline `#ToppingLebihBanyak`.
* **New Identity:** **Coffeehouse Lab** — an elevated, specialty coffee roastery, artisanal coffee sanctuary, and laboratory-crafted beverage destination built upon the Starbucks Indonesia design language, editorial warmth, and craft aesthetic.

### 1.2 Core Brand Pillars for Coffeehouse Lab
1. **The Laboratory of Coffee Craft:** Scientific precision meets artisanal passion — single-origin bean selection, precision roast spectrums (Blonde, Medium, Dark), manual slow bars, and cold brew alchemy.
2. **The Sanctuary Experience:** An inviting "third place" sanctuary for community, focused productivity, and sensory discovery.
3. **Approachable Elegance:** Grounded in Starbucks Siren Green (`#007042`), Deep House Green (`#016241`), Forest Spruce (`#1A3C34`), and warm Espresso tones (`#382F2D` / `#3D3935`), accented by Dewata Terracotta (`#8D644B`) and Star Gold (`#D2A049`).
4. **Pill-shaped Elegance & Architectural Accents:** 10px top accent bar, full-pill action buttons (`rounded-full`), and an 8px solid espresso bottom finish.

---

## 2. Design System & Design Tokens Specification

### 2.1 Color Tokens
```css
:root {
  /* Coffeehouse Lab Greens */
  --sbux-green-primary: #007042;     /* Siren Green — Primary CTA, badges, highlights */
  --sbux-green-dark: #016241;        /* Deep House Green — Container backdrops & accents */
  --sbux-green-forest: #1A3C34;      /* Forest Spruce — Dark cards, megamenu, rich headers */
  --sbux-green-pine: #1E3932;        /* Dark Pine — Global signature dark background */
  --sbux-green-leaf: #2A8A15;        /* Fresh Leaf — Interactive hovers, active tabs */
  --sbux-green-spring: #5CA61F;      /* Spring Green — Success tags, seasonal notes */
  --sbux-green-matcha: #E7F1BF;      /* Matcha Mist — Soft botanical badges */

  /* Roast Spectrum (Classification System) */
  --sbux-roast-blonde: #E6A513;      /* Blonde Roast — Light, citrusy, mellow */
  --sbux-roast-medium: #B15B11;      /* Medium Roast — Balanced, nutty, caramel */
  --sbux-roast-dark: #7A003C;        /* Dark Roast — Bold, smoky, dark chocolate */

  /* Reserve, Lab & Gold Accents */
  --sbux-dewata-terracotta: #8D644B; /* Artisanal terracotta, slow bar craft */
  --sbux-gold-reward: #D2A049;       /* Star Gold, award badges, lab tier notes */

  /* Neutrals & Surfaces */
  --sbux-black-espresso: #382F2D;    /* Espresso Dark Brown — Footer bottom 8px stripe */
  --sbux-charcoal: #3D3935;          /* Warm Charcoal — High-contrast body text & titles */
  --sbux-gray-text: #666666;         /* Muted Gray — Metadata, body secondary */
  --sbux-gray-muted: #8A8885;        /* Stone Gray — Disabled states, subtle borders */
  --sbux-border-light: #EDEEEE;      /* Oatmeal border — Card borders, dividers */
  --sbux-surface-warm: #F7F7F7;      /* Warm Off-White — Footer background, alternate sections */
  --sbux-surface-soft: #F0F0F0;      /* Soft Gray — Input fields, search backdrops */
  --sbux-surface-pure: #FFFFFF;      /* Pure White — Main surface backdrop */
}
```

### 2.2 Typography Hierarchy
* **Display & Impact Headings:** `'Pike-Bold'`, `'Oswald'`, `'Bebas Neue'`, sans-serif.
* **Body UI & Navigation:** `'SoDoSans'`, `'Inter'`, system-ui, sans-serif.
* **Editorial Storytelling & Origins:** `'Mercury Text G1'`, `'Merriweather'`, Georgia, serif.
* **Subtitles & Badges:** `'TradeGothic'`, `'Franklin Gothic'`, `'Arial Narrow'`, sans-serif.

---

## 3. Global Foundation (Step 0)

Before updating individual pages, the global shell and token engine must be converted:

### 3.1 `src/app/globals.css`
* Replace bakery color variables (`--color-brand-red`, `--color-brand-gold`, etc.) with the `sbux-*` palette in `@theme inline`.
* Ensure base text color is `#3D3935` (Warm Charcoal) and base background is clean `#FFFFFF` / `#F7F7F7`.
* Add reusable utility classes: `.btn-pill-primary`, `.btn-pill-outline`, `.badge-roast-blonde`, `.badge-roast-medium`, `.badge-roast-dark`, `.top-accent-bar`.

### 3.2 `src/app/layout.tsx`
* Update default metadata:
  * Title template: `%s | Coffeehouse Lab`
  * Default title: `Coffeehouse Lab | Specialty Coffee Roasters & Artisanal Cafe`
  * Description: `Specialty coffee roastery, artisanal pour-over bars, espresso lab creations, and tranquil cafe sanctuaries by Coffeehouse Lab.`
  * Keywords: `Coffeehouse Lab, Specialty Coffee, Coffee Roasters, Espresso Bar, Pour Over, Cold Brew, Cafe Sanctuary, Single Origin Beans`.
  * OpenGraph / Twitter meta to Coffeehouse Lab brand assets.

### 3.3 `src/components/layout/Navbar.tsx`
* Add the **10px top accent bar** (`#007042`).
* Logo branding: **Coffeehouse Lab** with clean coffee icon / monogram badge.
* Main navigation links:
  * **Home** (`/`)
  * **Menu Book** (`/book`)
  * **Sanctuaries / Branches** (`/branches`)
  * **Our Story** (`/about`)
  * **Partnership** (`/partnership`)
  * **Career** (`/career`)
* Action buttons: "Find a Cafe" (`/branches`) with `bi-geo-alt-fill` or Lucide `MapPin`, and "Order Coffee" (`/book`).

### 3.4 `src/components/layout/Footer.tsx`
* Background: `#F7F7F7` with clean multi-column layout (`Our Coffee`, `The Lab Experience`, `Company`, `Support`).
* Distinctive signature bottom: **`8px solid #382F2D`** (Espresso dark brown).
* Update brand copy, social links, store hours, and copyright to **Coffeehouse Lab**.

---

## 4. Page-by-Page Transformation Roadmap

```mermaid
graph TD
    S0[Step 0: Global Foundation, Tokens, Navbar & Footer] --> S1[Step 1: Home Page /]
    S1 --> S2[Step 2: Branches Page /branches]
    S2 --> S3[Step 3: About Page /about]
    S3 --> S4[Step 4: FAQ Page /faq]
    S4 --> S5[Step 5: Career Page /career]
    S5 --> S6[Step 6: Partnership Page /partnership]
    S6 --> S7[Step 7: Contact Page /contact]
    S7 --> S8[Step 8: Menu Book Page /book]
```

---

### Step 1: Home Page (`/`)
* **Target Files:**
  * `src/app/(public)/page.tsx`
  * `src/components/home/HeroSection.tsx`
  * `src/components/home/FeaturedMenu.tsx`
  * `src/components/home/AboutSnippet.tsx`
  * `src/components/home/BundleDeals.tsx` (re-imagined as **Roastery Flight & Coffee Pairings**)
  * `src/components/home/Testimonials.tsx`
  * `src/components/home/VisitUs.tsx`
* **Content & Features:**
  * **Hero Section:** "Crafted to Perfection, Roasted with Passion" — warm cinematic coffee visual, Siren Green CTA pill buttons ("Explore Coffee Menu", "Visit Sanctuary").
  * **The Roast Spectrum Bar:** Interactive interactive showcase of Blonde (`#E6A513`), Medium (`#B15B11`), and Dark Roast (`#7A003C`) flavor notes and origins.
  * **Featured Lab Brews:** Espresso Reserve, Cold Drip Alchemy, Velvet Oat Flat White, and Signature Cascara Infusions.
  * **Artisanal Pairing Sets:** Replace bakery bundles with Specialty Coffee Flight + Handcrafted Brioche/Pastry pairings.
  * **The Lab Philosophy Snippet:** Editorial storytelling on ethical sourcing, farm relationships, and master roasting craft.
  * **Customer Tasting Notes (Testimonials):** Real coffee enthusiast impressions and barista recommendations.
  * **Find Your Sanctuary (Visit Us):** Store locator card with live opening status and amenities.

---

### Step 2: Branches Page (`/branches`)
* **Target Files:**
  * `src/app/(public)/branches/page.tsx`
  * `src/app/(public)/branches/BranchesClient.tsx`
* **Content & Features:**
  * **Headline:** "Discover Our Coffee Sanctuaries & Roastery Bars"
  * **Coffeehouse Amenities Filter:**
    * Slow Pour-Over Bar (V60, Chemex, Aeropress)
    * Nitro Cold Brew on Tap
    * High-Speed Fiber Wi-Fi & Workspaces
    * Quiet Meeting Corners
    * Outdoor Pet-Friendly Garden
    * Drive-Thru & Quick Pick-up
  * **Branch Cards:**
    * Flagship Lab & Roastery
    * Reserve Coffee Sanctuary
    * Express Coffee Bar
  * Operating hours (e.g. 07.00 - 23.00), direct Google Maps link, WhatsApp barista contact, and live status indicator ("Open Now").

---

### Step 3: About Page (`/about`)
* **Target Files:**
  * `src/app/(public)/about/page.tsx`
* **Content & Features:**
  * **Heritage & Mission:** The origin story of Coffeehouse Lab — bridging traditional farming heritage with modern sensory roasting science.
  * **Ethical Sourcing & Direct Trade:** Celebrating single-origin growers from Aceh Gayo, Toraja Sapan, Bali Kintamani, and Flores Bajawa.
  * **The Roasting Laboratory:** Precision temperature curves, small-batch roasting, and sensory cupping protocols (SCA standards).
  * **Sustainability & Community:** Zero-waste coffee grounds initiative, compostable packaging, and barista apprenticeship programs.

---

### Step 4: FAQ Page (`/faq`)
* **Target Files:**
  * `src/app/(public)/faq/page.tsx`
* **Content & Features:**
  * **Interactive Categorized FAQ Accordion:**
    1. **Coffee & Roasts:** "How do I choose between Blonde, Medium, and Dark roasts?", "What grind size should I request for home brewing?"
    2. **Dietary & Milk Alternatives:** "Do you offer oat, almond, or soy milk?", "Are your syrups made in-house?"
    3. **Orders & Subscriptions:** "Can I order whole beans freshly roasted?", "Do you have coffee bean delivery subscriptions?"
    4. **In-Store & Events:** "Can I book a table for remote work or meetings?", "Do you host public cupping sessions?"
  * Search bar with instant keyword matching.

---

### Step 5: Career Page (`/career`)
* **Target Files:**
  * `src/app/(public)/career/page.tsx`
* **Content & Features:**
  * **Brand Culture:** "Join the Coffeehouse Lab Collective — Where Passion Meets Craft".
  * **Barista Certification Pathway:** From Junior Barista to Certified Coffee Master & Sensory Specialist.
  * **Open Positions Grid:**
    * Specialty Coffee Barista (Full-time / Part-time)
    * Roastery Lab Apprentice & QC Assistant
    * Cafe Shift Lead & Hospitality Supervisor
    * Social Media & Creative Storyteller
  * **Benefits & Perks:** Free daily specialty coffee ration, SCA certification sponsorship, health coverage, and creative growth.
  * Interactive application submission modal / form.

---

### Step 6: Partnership Page (`/partnership`)
* **Target Files:**
  * `src/app/(public)/partnership/page.tsx`
* **Content & Features:**
  * **Corporate & B2B Solutions:**
    * Office Specialty Coffee Stations & Automated Bean Supply
    * Wholesale Roasted Beans for Independent Cafes & Restaurants
    * Customized Corporate Gifting & Coffee Discovery Boxes
    * Event Espresso Bar Pop-ups & Catering
  * **Farmer & Producer Collaboration:** Direct partnership program for Indonesian specialty coffee farm cooperatives.
  * **Inquiry Form:** Structured form to capture company details, volume requirements, and specific coffee needs.

---

### Step 7: Contact Page (`/contact`)
* **Target Files:**
  * `src/app/(public)/contact/page.tsx`
  * `src/components/contact/ContactForm.tsx` (if present)
* **Content & Features:**
  * **Coffeehouse Concierge:** Warm invitation to reach out for general questions, private event bookings, or sensory feedback.
  * **Direct Contact Channels:**
    * Flagship Roastery Hotline & WhatsApp Concierge
    * Customer Care Email: `hello@coffeehouselab.com`
    * Corporate Inquiries: `partner@coffeehouselab.com`
  * **Interactive Contact Form:** Name, Email, Subject (General Inquiry, Cupping Session, Event Reservation, Feedback), and Message.
  * Embedded Map & Quick Navigation to all active sanctuaries.

---

### Step 8: Menu Book Page (`/book`)
* **Target Files:**
  * `src/app/book/page.tsx`
  * `src/app/book/MenuBookClient.tsx`
* **Content & Features:**
  * **Digital Coffee Tasting Book & Beverage Catalog:**
    * Realistic interactive flipbook format or modern magazine layout.
    * **Chapter 1: The Espresso Lab:** Ristretto, Espresso Macchiato, Cortado, Flat White, Americano, Specialty Lattes.
    * **Chapter 2: Single Origin & Manual Brews:** V60 Pour-over, Chemex, French Press, AeroPress profiles with origin tasting notes (citrus, floral, cocoa, caramel).
    * **Chapter 3: Cold Alchemy & Nitro:** 18-hour Cold Brew, Nitro Cascara Fizz, Vanilla Sweet Cream Cold Brew.
    * **Chapter 4: Botanical Teas & Refreshers:** Ceremonial Matcha Latte, Hibiscus Berry Spritzer, Chamomile Citrus Blossom.
    * **Chapter 5: Artisanal Bakery Pairings:** Freshly baked Almond Croissant, Sourdough Sandwiches, Cinnamon Swirls, Sea Salt Brownies.
  * Visual roast spectrum indicator badges on each beverage.
  * Quick "Order to Table / Takeaway" CTA.

---

## 5. Execution Timeline & Verification Protocol

| Phase | Milestone | Expected Deliverable | Verification Check |
|---|---|---|---|
| **Phase 0** | Global Foundation | `globals.css`, `layout.tsx`, `Navbar.tsx`, `Footer.tsx` | Visual consistency, 10px top bar, new brand typography & colors |
| **Phase 1** | Home Page Rebrand | `src/app/(public)/page.tsx` & home components | Full coffeehouse hero, roast spectrum, artisanal menu |
| **Phase 2** | Branches Sanctuary Page | `src/app/(public)/branches/page.tsx` & client | Coffeehouse amenities, location search, live status |
| **Phase 3** | About Heritage Page | `src/app/(public)/about/page.tsx` | Bean sourcing story, roastery lab values |
| **Phase 4** | FAQ Coffee Guide | `src/app/(public)/faq/page.tsx` | Coffee questions, roast levels, dairy options |
| **Phase 5** | Career Barista Culture | `src/app/(public)/career/page.tsx` | Barista positions, coffee master pathway |
| **Phase 6** | Partnership & B2B | `src/app/(public)/partnership/page.tsx` | Wholesale beans, office coffee solutions |
| **Phase 7** | Contact Concierge | `src/app/(public)/contact/page.tsx` | Inquiries, private cuppings, direct links |
| **Phase 8** | Digital Menu Book | `src/app/book/page.tsx` & client | Flipbook/catalog of espresso, pour-overs, pairings |

---

*Authored by Antigravity IDE for Coffeehouse Lab.*
