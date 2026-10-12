# Implementation Plan: Complete Metadata & Open Graph Strategy

## 1. Goal
Replace the default platform preview images with a custom Open Graph (OG) snapshot of the FreeNow Bakery website, and implement robust, SEO-friendly metadata (including social media tags) across the entire application.

## 2. Taking the Website Snapshot (OG Image)
- **Objective:** Create a representative, high-quality snapshot of the website to serve as the default preview image when sharing the URL on WhatsApp, Instagram, Facebook, Twitter, etc.
- **Action:** I will utilize a headless browser automation script to navigate to the locally running website (`http://localhost:3000`), capture a high-quality screenshot at `1200x630` pixels (the recommended OG image size), and save it as `public/og-image.jpg`.

## 3. Global Metadata Enhancement (`src/app/layout.tsx`)
We will enhance the existing `metadata` object in the root layout to be much more comprehensive:
- **Base Config:** Ensure `metadataBase` perfectly maps to your production URL.
- **OpenGraph (Facebook/WhatsApp):** Expand with `url`, `locale`, `type`, and explicitly link the newly captured `og-image.jpg`.
- **Twitter / X:** Enhance the `summary_large_image` card with specific `creator` and `site` handles.
- **Robots & Canonical:** Set up canonical links (`alternates: { canonical: '/' }`) to prevent duplicate content issues with search engines.
- **JSON-LD Schema:** Refine the existing `LocalBusiness` schema and add a `WebSite` schema for better Google Search Rich Snippets.

## 4. Page-Specific Metadata
Currently, sub-pages (Menu, Custom Cake, About, Contact, FAQ) likely inherit the home page's title and description. We will export custom `metadata` objects in each route's `page.tsx`:
- **`/menu`**: Focus keywords on "menu freenow bakery", "pesan online", "ice cream makassar".
- **`/custom-cake`**: Focus on "custom cake makassar", "kue ulang tahun premium", "wedding cake".
- **`/about`**: Focus on the history, vision, and premium quality of FreeNow Bakery.
- **`/contact` & `/faq`**: Focus on location details (Jl. Poros Sunu) and customer service keywords.

## 5. Proposed Execution Steps
1. **Capture Snapshot:** Run a script to capture the 1200x630 snapshot of the homepage and save it to `public/og-image.jpg`.
2. **Global Update:** Rewrite the metadata export in `src/app/layout.tsx`.
3. **Route Updates:** Inject specific `metadata` exports into each public page (`src/app/(public)/*/page.tsx`).
4. **Verification:** Ensure the build passes and no metadata conflicts exist.
