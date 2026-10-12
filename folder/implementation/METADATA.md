# FreeNow Bakery & Ice Cream — SEO, AEO & GEO Implementation Plan

**Domain:** https://www.freenow-bakery.com/  
**Previous URL to replace:** https://freenow-bakeryicecream.vercel.app  
**Meta Image:** `/hero-section/Meta Data.png`  
**Date:** September 2026

---

## Current State Audit

### What's Already Done (Good Foundation)
- Root `layout.tsx` has basic `openGraph` and `twitter` metadata
- `LocalBusiness` JSON-LD schema is injected in the root `<head>`
- Each public page has its own `export const metadata` with title + description
- Meta image is already referenced at `/hero-section/Meta%20Data.png`
- WhatsApp, Google Maps, and email are present in the contact page

### What's Missing / Broken
- `metadataBase` still points to the old **Vercel URL** — must switch to `https://www.freenow-bakery.com`
- No `sitemap.xml` — Google/Bing can't crawl efficiently
- No `robots.txt` — no crawl instructions, no sitemap pointer
- OpenGraph `url` field is hardcoded to the old Vercel URL
- No `FAQPage` JSON-LD structured data on the `/faq` page (critical for AEO)
- No `BreadcrumbList` JSON-LD on inner pages
- No `WebSite` schema with `SearchAction` (helps GEO / AI assistants)
- JSON-LD `url` in root layout still uses old Vercel URL env fallback
- Inner pages have no canonical tag set

---

## Implementation Order of Operations

### PHASE 1 — Fix the Foundation (Critical, Do First)

#### 1.1 — Update `metadataBase` & All Hardcoded URLs
**File:** `src/app/layout.tsx`

Change `metadataBase` from the Vercel URL to `https://www.freenow-bakery.com`,
update `openGraph.url` and JSON-LD `url` field to use the new domain.
Also update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables.

```ts
// BEFORE
metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://freenow-bakeryicecream.vercel.app"),

// AFTER
metadataBase: new URL("https://www.freenow-bakery.com"),
```

#### 1.2 — Enhance Root Metadata
**File:** `src/app/layout.tsx`

- Add `themeColor`, `appleWebApp`, `manifest` link
- Add `verification` object (Google Search Console)
- Expand `keywords` to include long-tail Bahasa Indonesia terms
- Add `WebSite` schema alongside `LocalBusiness` for GEO/AI discoverability

New keywords to add:
```
"es krim makassar", "roti makassar", "kue ulang tahun makassar",
"pizza makassar", "milkshake makassar", "toko kue online makassar",
"bakeri jl poros sunu", "freenow official", "topping lebih banyak",
"jajan makassar", "dessert makassar"
```

---

### PHASE 2 — Per-Page Metadata Upgrade

#### 2.1 — Homepage `(public)/page.tsx`
- Add full `openGraph` with explicit image, type, and `url`
- Add `alternates.canonical`

#### 2.2 — Book/Menu Page `app/book/page.tsx`
- Title: `"Menu FreeNow — Es Krim, Roti, Pizza & Milkshake | Makassar"`
- Description: long-tail, includes topping, categories, price range
- Add full `openGraph` block

#### 2.3 — About Page `(public)/about/page.tsx`
- Title: `"Tentang Kami — Cerita FreeNow Bakery & Ice Cream Makassar"`
- Add full `openGraph` and `alternates.canonical`

#### 2.4 — Contact Page `(public)/contact/page.tsx`
- Title: `"Kontak & Lokasi FreeNow — Jl. Poros Sunu, Makassar"`
- Add full `openGraph` and `alternates.canonical`

#### 2.5 — FAQ Page `(public)/faq/page.tsx` ⭐ HIGHEST PRIORITY FOR AEO
- Title: `"FAQ — Pertanyaan Umum FreeNow Bakery & Ice Cream"`
- Add `FAQPage` JSON-LD with actual Q&A pairs pulled from the accordion

This is the #1 driver for Answer Engine Optimization (AEO). When people ask
Google or AI assistants about FreeNow, the FAQ structured data makes our
answers appear directly in the AI response.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apa jam buka FreeNow Bakery & Ice Cream?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FreeNow Bakery & Ice Cream buka setiap hari dari pukul 07.00 hingga 23.00 WITA."
      }
    },
    {
      "@type": "Question",
      "name": "Di mana lokasi FreeNow Bakery?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FreeNow berlokasi di Jl. Sunu Komp. Unhas No. 154, Makassar, Sulawesi Selatan."
      }
    },
    {
      "@type": "Question",
      "name": "Berapa harga produk di FreeNow?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Harga produk FreeNow mulai dari Rp 10.000 hingga Rp 150.000."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah FreeNow menerima pesanan online?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Saat ini pemesanan tersedia melalui WhatsApp. Fitur pesan online sedang dalam pengembangan."
      }
    }
  ]
}
```

#### 2.6 — Career & Other Pages
- Add proper metadata + `JobPosting` JSON-LD for active positions
- Partnership, Privacy, Terms: add canonical links

---

### PHASE 3 — Sitemap & Robots (Critical for Crawlability)

#### 3.1 — Generate `sitemap.xml`
**File to create:** `src/app/sitemap.ts`

Next.js App Router automatically serves this at `/sitemap.xml`.

```ts
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.freenow-bakery.com";
  return [
    { url: base,                        priority: 1.0, changeFrequency: "weekly"  },
    { url: `${base}/book`,              priority: 0.9, changeFrequency: "daily"   },
    { url: `${base}/faq`,               priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/about`,             priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/contact`,           priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/career`,            priority: 0.6, changeFrequency: "weekly"  },
    { url: `${base}/partnership`,       priority: 0.5, changeFrequency: "monthly" },
    { url: `${base}/privacy`,           priority: 0.3, changeFrequency: "yearly"  },
    { url: `${base}/terms`,             priority: 0.3, changeFrequency: "yearly"  },
  ];
}
```

> Admin, checkout, login, and branch pages are intentionally EXCLUDED from the sitemap.

#### 3.2 — Configure `robots.txt`
**File to create:** `src/app/robots.ts`

```ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/checkout", "/login", "/[branchId]/"],
      },
    ],
    sitemap: "https://www.freenow-bakery.com/sitemap.xml",
  };
}
```

---

### PHASE 4 — JSON-LD Structured Data Upgrades

#### 4.1 — Upgrade Root `LocalBusiness` Schema
**File:** `src/app/layout.tsx`

Add the following missing fields to the existing schema:
```json
{
  "image": "https://www.freenow-bakery.com/hero-section/Meta%20Data.png",
  "logo": "https://www.freenow-bakery.com/Logo/freenow-logo.png",
  "menu": "https://www.freenow-bakery.com/book",
  "acceptsReservations": false,
  "paymentAccepted": "Cash, Transfer Bank",
  "currenciesAccepted": "IDR",
  "sameAs": [
    "https://www.instagram.com/freenowofficial",
    "https://www.tiktok.com/@official.freenow"
  ]
}
```

#### 4.2 — Add `WebSite` Schema (for GEO / AI Discoverability)
Inject alongside `LocalBusiness` in root layout:

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "FreeNow Bakery & Ice Cream",
  "url": "https://www.freenow-bakery.com",
  "description": "Toko Kue & Es Krim Premium Makassar — #ToppingLebihBanyak",
  "inLanguage": "id-ID",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.freenow-bakery.com/book?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

#### 4.3 — `BreadcrumbList` on Inner Pages
Add to `/about`, `/faq`, `/contact`, `/career` as JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.freenow-bakery.com" },
    { "@type": "ListItem", "position": 2, "name": "FAQ",  "item": "https://www.freenow-bakery.com/faq" }
  ]
}
```

---

### PHASE 5 — On-Page Content & AEO

#### 5.1 — FAQ Content Refresh
Add AI-friendly, question-phrased FAQs:
- "Apakah FreeNow menerima pesanan online?"
- "Berapa harga es krim di FreeNow?"
- "Apakah FreeNow bisa pesan kue ulang tahun?"
- "Bagaimana cara pesan di FreeNow Bakery?"
- "Apakah FreeNow ada layanan delivery atau antar?"
- "Topping apa saja yang tersedia di FreeNow?"

#### 5.2 — Natural Keyword Density
Ensure the About and Home pages naturally mention:
"Makassar", "es krim premium", "bakery", "Jl. Poros Sunu", "topping berlimpah"

---

### PHASE 6 — Social Media & Open Graph Polish

#### 6.1 — Meta Image Requirements
The `Meta Data.png` (currently in `/hero-section/`) must be:
- **Exact size:** 1200 × 630px for optimal OG preview on all platforms
- **File size:** Under 1MB recommended
- Verify dimensions before deploy

#### 6.2 — Social Preview Testing Tools
After deploying, test with:
- **Facebook/WhatsApp Debugger:** https://developers.facebook.com/tools/debug/
- **Twitter Card Validator:** https://cards-dev.twitter.com/validator
- **LinkedIn Inspector:** https://www.linkedin.com/post-inspector/
- **Google Rich Results:** https://search.google.com/test/rich-results
- **WhatsApp:** Paste link directly in a chat to see preview

---

## Files Summary Table

| File | Action | Priority |
|------|--------|----------|
| `src/app/layout.tsx` | Modify — fix domain URL, expand metadata, add WebSite JSON-LD | 🔴 Critical |
| `src/app/sitemap.ts` | **Create** — Next.js sitemap | 🔴 Critical |
| `src/app/robots.ts` | **Create** — robots config | 🔴 Critical |
| `src/app/(public)/faq/page.tsx` | Modify — add FAQPage JSON-LD | 🟠 High |
| `src/app/(public)/page.tsx` | Modify — add full OG, canonical | 🟠 High |
| `src/app/book/page.tsx` | Modify — add full OG, canonical | 🟠 High |
| `src/app/(public)/about/page.tsx` | Modify — expand metadata + BreadcrumbList | 🟡 Medium |
| `src/app/(public)/contact/page.tsx` | Modify — expand metadata + BreadcrumbList | 🟡 Medium |
| `src/app/(public)/career/page.tsx` | Modify — add metadata | 🟡 Medium |
| `src/app/(public)/partnership/page.tsx` | Modify — add canonical | 🟢 Low |
| `src/app/(public)/privacy/page.tsx` | Modify — add canonical | 🟢 Low |
| `src/app/(public)/terms/page.tsx` | Modify — add canonical | 🟢 Low |
| Vercel ENV vars | Set `NEXT_PUBLIC_SITE_URL=https://www.freenow-bakery.com` | 🔴 Critical |

---

## Post-Deployment Checklist

- [ ] Verify `https://www.freenow-bakery.com/sitemap.xml` loads correctly
- [ ] Verify `https://www.freenow-bakery.com/robots.txt` loads correctly
- [ ] Submit sitemap in **Google Search Console**
- [ ] Submit sitemap in **Bing Webmaster Tools**
- [ ] Verify domain in Google Search Console
- [ ] Run **Google Rich Results Test** on `/` (LocalBusiness)
- [ ] Run **Google Rich Results Test** on `/faq` (FAQPage)
- [ ] Test OG preview in **Facebook Debugger** (force scrape)
- [ ] Test **Twitter Card Validator**
- [ ] Test **WhatsApp** link preview manually
- [ ] Check **Core Web Vitals** in PageSpeed Insights

---

## GEO (Generative Engine Optimization) Notes

For AI assistants (ChatGPT, Gemini, Perplexity) to surface FreeNow in answers:

1. **FAQPage schema** is the single most impactful change — AI pulls structured Q&A directly
2. **WebSite schema with SearchAction** signals the site is a discoverable entity
3. **Consistent NAP** (Name, Address, Phone) across all pages and JSON-LD schemas
4. **Natural language descriptions** in meta — write as if answering a spoken question
5. **Local entity mentions** — consistently reference "Makassar", "Jl. Poros Sunu", "Sulawesi Selatan"
