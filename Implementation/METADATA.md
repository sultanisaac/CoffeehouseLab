# Coffeehouse Lab — Comprehensive Website Metadata & Social Preview Plan

> **Document:** `Implementation/METADATA.md`  
> **Target Production URL:** `https://coffeehouselab.vercel.app/`  
> **Primary Snapshot Image:** `public/hero-section/Meta Data.png`  
> **Brand Identity:** Coffeehouse Lab — Specialty Coffee Roasters & Cafe Sanctuary  

---

## 1. Executive Summary & Root Cause Analysis

### 1.1 The Current Problem: "Bolt Previews" Appearing on Link Sharing
When links to `https://coffeehouselab.vercel.app/` are shared across messaging apps (WhatsApp, Telegram, iMessage) and social networks (Twitter/X, LinkedIn, Facebook, Discord, Slack), users currently observe legacy Bolt.new preview cards or blank fallbacks instead of the branded Coffeehouse Lab snapshot.

**Root Causes Identified:**
1. **Filename Spacing & URL Encoding:** The snapshot image file is named `Meta Data.png` (with a space). In `src/app/layout.tsx`, it is referenced as `/hero-section/Meta%20Data.png`. Many platform crawlers (particularly WhatsApp, Telegram, and older LinkedIn scrapers) fail to resolve relative paths containing URL-encoded spaces (`%20`).
2. **Missing Next.js 16 File-Based Convention:** Next.js App Router relies on reserved file conventions (`src/app/opengraph-image.png` and `src/app/twitter-image.png`). Without these standard files, Next.js does not generate automatic `og:image:width`, `og:image:height`, and `og:image:type` headers that platforms require.
3. **File Size & WhatsApp Crawler Limits:** The current `icon.jpg` and `icon.jpeg` in `src/app/` are raw ~1.38 MB files. WhatsApp's link preview crawler strictly enforces a **300 KB limit** for social preview images. Images exceeding 300 KB are silently discarded by WhatsApp, causing it to fall back to whatever cached image was previously crawled (the old Bolt.new bootstrap snapshot).
4. **Social Platform Cache Persistence:** Platforms like Facebook, Twitter, and LinkedIn aggressively cache link preview metadata for up to 30 days unless explicitly cleared via their official debuggers or invalidated with new asset URLs.

---

## 2. High-Fidelity Social Asset Pipeline

We will generate web-optimized, spec-compliant image assets derived directly from `public/hero-section/Meta Data.png`:

| Asset Path | Intended Use | Dimensions | Format | Max Size | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `src/app/opengraph-image.png` | Next.js App Router auto-OG | 1200 × 630 px | PNG / WebP | < 250 KB | Next.js native convention, 1.91:1 ratio |
| `src/app/twitter-image.png` | Twitter Large Summary Card | 1200 × 630 px | PNG / WebP | < 250 KB | Optimized for Twitter / X feed previews |
| `public/og-image.png` | Static fallback for HTML headers | 1200 × 630 px | PNG | < 250 KB | Clean slug without spaces for legacy bots |
| `src/app/apple-icon.png` | iOS Safari Bookmark & Home Screen | 180 × 180 px | PNG | < 50 KB | High-resolution rounded app emblem |
| `src/app/icon.png` | Next.js dynamic browser tab favicon | 32 × 32 / 48 × 48 px | PNG | < 20 KB | Crisp Coffeehouse Lab seal |
| `public/favicon.ico` | Standard browser fallback | Multi-size ICO | ICO | < 30 KB | Replaces existing 1.38 MB raw file |

---

## 3. Metadata Architecture Specification (`src/app/layout.tsx`)

### 3.1 Core Configuration Tokens
```typescript
const SITE_URL = "https://coffeehouselab.vercel.app";
const BRAND_NAME = "Coffeehouse Lab";
const TAGLINE = "Specialty Coffee Roasters & Cafe Sanctuary";
const DEFAULT_TITLE = `${BRAND_NAME} | ${TAGLINE}`;
const DEFAULT_DESCRIPTION = 
  "An Indonesian specialty coffee laboratory featuring curated single-origin beans, precision brewing craft, artisanal pour-over bars, and serene cafe sanctuaries. Open daily 07:00 AM – 11:00 PM WIB.";
```

### 3.2 Metadata Object Structure
```typescript
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${BRAND_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: BRAND_NAME,
  authors: [{ name: "Coffeehouse Lab Artisanal Roastery", url: SITE_URL }],
  generator: "Next.js",
  keywords: [
    "Coffeehouse Lab",
    "Specialty Coffee Jakarta",
    "Coffee Roaster Indonesia",
    "Artisanal Coffee Sanctuary",
    "Pour Over Slow Bar",
    "Single Origin Beans",
    "Espresso Lab",
    "Cold Brew Alchemy",
    "Jakarta Coffee Sanctuary",
    "Cikini Cafe",
    "Menteng Coffee Roasters"
  ],
  referrer: "origin-when-cross-origin",
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-US": `${SITE_URL}/`,
      "id-ID": `${SITE_URL}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Coffeehouse Lab — Crafted to Perfection, Roasted with Passion",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    site: "@coffeehouselab",
    creator: "@coffeehouselab",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        alt: "Coffeehouse Lab — Crafted to Perfection, Roasted with Passion",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Jakarta Pusat",
    "geo.position": "-6.1915;106.8335",
    "ICBM": "-6.1915, 106.8335",
  },
};
```

---

## 4. Structured Data (JSON-LD Rich Snippets)

To guarantee that Google Search and AI answer engines present rich knowledge cards with star ratings, opening hours, and direct digital menu links:

### 4.1 Schema 1: `CafeOrCoffeeShop` (Local Business)
* `@type`: `CafeOrCoffeeShop`
* `name`: Coffeehouse Lab
* `image`: `https://coffeehouselab.vercel.app/og-image.png`
* `logo`: `https://coffeehouselab.vercel.app/Logo/CoffehouseLab.jpg`
* `address`: Jl. Cikini Raya No. 45, Menteng, Jakarta Pusat 10330, ID
* `geo`: Lat `-6.1915`, Long `106.8335`
* `openingHours`: Monday–Sunday `07:00–23:00`
* `servesCuisine`: `["Specialty Coffee", "Single Origin Pour Over", "Espresso Alchemy", "Artisanal Bakery"]`
* `menu`: `https://coffeehouselab.vercel.app/book`
* `priceRange`: `Rp18.000 – Rp85.000`
* `aggregateRating`: 4.9/5 based on 240+ reviews

### 4.2 Schema 2: `Organization` & Social Graph
* `sameAs`:
  * Instagram: `https://www.instagram.com/coffeehouselab`
  * TikTok: `https://www.tiktok.com/@coffeehouselab`
  * Google Maps: Verified sanctuary location
* `contactPoint`: Customer concierge WhatsApp & Concierge Desk

### 4.3 Schema 3: `WebSite` with SearchAction
* Enables site search deep linking directly from search engine query results to `/book?q={search_term}`.

---

## 5. Web App Manifest (`src/app/manifest.ts`)

Create a native Next.js `manifest.ts` so when mobile visitors add Coffeehouse Lab to their Home Screen:
* **Name:** `Coffeehouse Lab | Specialty Coffee Roasters`
* **Short Name:** `Coffeehouse Lab`
* **Description:** Artisanal specialty coffee laboratory & cafe sanctuary.
* **Theme Color:** `#007042` (Siren Green)
* **Background Color:** `#FFFFFF`
* **Display:** `standalone`
* **Orientation:** `portrait`
* **Icons:** 192x192 and 512x512 maskable PNG icons.

---

## 6. Granular Per-Page Metadata Matrix

Each public route will feature custom, high-converting titles, descriptions, and canonical URLs:

| Route | Page Title | Open Graph Description | Dedicated Keywords |
| :--- | :--- | :--- | :--- |
| `/` | `Coffeehouse Lab \| Specialty Coffee Roasters & Cafe Sanctuary` | Specialty coffee roastery, single-origin pour overs, and serene cafe sanctuaries. | roastery, pour over, single origin, jakarta cafe |
| `/book` | `Digital Coffee Menu & Tasting Notes \| Coffeehouse Lab` | Explore our interactive coffee book, origin profiles, processing methods, and pastries. | coffee menu, tasting notes, v60 beans, cold brew |
| `/about` | `Our Story & Roastery Philosophy \| Coffeehouse Lab` | From bean origin to mindful extraction — discover the philosophy behind Coffeehouse Lab. | coffee roastery story, ethical sourcing, precision roasting |
| `/branches` | `Sanctuary Locations & Slow Bars \| Coffeehouse Lab` | Find your nearest Coffeehouse Lab sanctuary, operating hours, amenities, and maps. | cafe locations, jakarta slow bar, coffee shops near me |
| `/career` | `Join the Roastery & Barista Guild \| Coffeehouse Lab` | Career opportunities for passionate baristas, roasters, and hospitality artisans. | barista jobs, coffee roaster careers, f&b hiring |
| `/contact` | `Concierge & Inquiries \| Coffeehouse Lab` | Get in touch for table bookings, roastery tours, bean wholesale, or private events. | contact coffee shop, wholesale beans, event booking |
| `/faq` | `Frequently Asked Questions \| Coffeehouse Lab` | Answers regarding bean origins, brewing recipes, decaf options, and online ordering. | coffee faq, brewing guide, decaf specialty coffee |

---

## 7. Social Platform Cache Invalidation Playbook

Once deployed, social platforms may still serve their cached "Bolt" cards for 24–48 hours unless purged. The plan includes using the official platform debugging tools:

1. **WhatsApp & iMessage:**
   * Append a cache-busting query parameter upon first share (e.g., `https://coffeehouselab.vercel.app/?v=2`). WhatsApp will immediately fetch the fresh `<300KB` image.
2. **Facebook / WhatsApp Meta Debugger:**
   * URL: `https://developers.facebook.com/tools/debug/`
   * Action: Enter `https://coffeehouselab.vercel.app/` -> Click **"Scrape Again"**.
3. **LinkedIn Post Inspector:**
   * URL: `https://www.linkedin.com/post-inspector/`
   * Action: Input `https://coffeehouselab.vercel.app/` -> Click **"Inspect"** to refresh LinkedIn's global CDN.
4. **Twitter / X Card Preview:**
   * Post or draft a tweet with the URL; Twitter will pull the new `twitter:card` and `twitter:image`.
5. **Telegram:**
   * Send the URL to `@WebpageBot` inside Telegram to force Telegram's proxy servers to recrawl the card.

---

## 8. Step-by-Step Implementation Workflow

```mermaid
graph TD
  A["Step 1: Image Optimization Pipeline"] --> B["Step 2: Next.js File Conventions"]
  B --> C["Step 3: Root Layout Metadata Upgrade"]
  C --> D["Step 4: Web App Manifest & Favicons"]
  D --> E["Step 5: Per-Page Dynamic Metadata"]
  E --> F["Step 6: Build & TypeScript Validation"]
  F --> G["Step 7: Cache Invalidation & Social Testing"]
```

### Phase 1: Asset Preparation & Optimization
1. Take `public/hero-section/Meta Data.png`.
2. Crop/scale to exact standard **1200 × 630 px** aspect ratio.
3. Optimize compression to maintain crystal-clear quality under **250 KB** (safely below WhatsApp's 300 KB limit).
4. Save as:
   - `src/app/opengraph-image.png`
   - `src/app/twitter-image.png`
   - `public/og-image.png`
5. Generate lightweight favicon assets (`icon.png`, `apple-icon.png`, `favicon.ico`) replacing the oversized 1.38 MB raw files.

### Phase 2: Root & Schema Enhancement
1. Update `src/app/layout.tsx`:
   - Replace relative/space-containing URLs with absolute `https://coffeehouselab.vercel.app/og-image.png`.
   - Add explicit dimensions (`1200x630`), MIME types, and `summary_large_image` card.
   - Refine `CafeOrCoffeeShop`, `Organization`, and `WebSite` JSON-LD schemas.
2. Create `src/app/manifest.ts` for PWA and mobile home-screen standards.

### Phase 3: Per-Page SEO & Metadata
1. Ensure all public route pages have descriptive, contextual `generateMetadata` or `metadata` exports.
2. Verify canonical URLs are correctly resolved for each route.

### Phase 4: Verification & Deployment
1. Run `npx tsc --noEmit` to confirm 0 TypeScript errors.
2. Run local production build test (`npm run build`).
3. Commit and push to trigger Vercel deployment.
4. Run official cache-invalidation scrapers on Meta, LinkedIn, and Telegram.

---

## 9. Approval Request

This plan is ready for your review. Once approved, implementation will proceed systematically without disrupting any running services.
