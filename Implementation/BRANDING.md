# Starbucks Indonesia Design System & Brand Guidelines
> **Extracted from [starbucks.co.id](https://www.starbucks.co.id/)**  
> *Targeted for immediate implementation in modern web applications (CSS Variables, Tailwind CSS, React, Vue, HTML).*

---

## 1. Executive Summary & Brand Identity

Starbucks’ digital design language is built on **approachable warmth, editorial craftsmanship, and intentional minimalism**. The Indonesian digital presence balances the global Seattle heritage with local flagship initiatives like **Starbucks Reserve Dewata Bali** and **Starbucks Rewards Indonesia**.

### Core Brand Pillars
* **The Siren Green Hero**: `#007042` is the energetic anchor for primary actions, badges, and feedback.
* **Espresso & Forest Depth**: Deep green (`#1E3932` / `#1A3C34`) and warm charcoal/espresso (`#3D3935` / `#382F2D`) provide grounded contrast without the harshness of pure black (`#000000`).
* **Roast Spectrum Color Coding**: Specific functional hues representing coffee roast profiles (Blonde `#E6A513`, Medium `#B15B11`, Dark `#7A003C`).
* **Dual Brand Personalities**:
  * **Core Brand**: Clean, functional, modern geometric sans (`SoDo Sans`).
  * **Reserve & Dewata**: Earthy craft tones (`#8D644B`), vintage industrial woodblock typography (`Knockout`), and editorial storytelling (`SoDo Serif`, `Trade Gothic`).

---

## 2. Color Palette & Functional Tokens

### 2.1 Primary Brand Colors

| Swatch | Color Name | Hex Code | RGB | Role / Usage |
| :--- | :--- | :--- | :--- | :--- |
| ![#007042](https://via.placeholder.com/15/007042/007042.png) | **Starbucks Siren Green** | `#007042` | `rgb(0, 112, 66)` | Primary brand color, CTA buttons, active states, top notification bar |
| ![#016241](https://via.placeholder.com/15/016241/016241.png) | **Deep House Green** | `#016241` | `rgb(1, 98, 65)` | Primary deep brand accent, brand container backgrounds |
| ![#1A3C34](https://via.placeholder.com/15/1A3C34/1A3C34.png) | **Forest Spruce** | `#1A3C34` | `rgb(26, 60, 52)` | Megamenu backgrounds, dark mode card surfaces, heading accents |
| ![#1E3932](https://via.placeholder.com/15/1E3932/1E3932.png) | **Starbucks Dark Pine** | `#1E3932` | `rgb(30, 57, 50)` | Global signature dark background for rewards and navigation |
| ![#2A8A15](https://via.placeholder.com/15/2A8A15/2A8A15.png) | **Fresh Leaf Green** | `#2A8A15` | `rgb(42, 138, 21)` | Interactive link hovers, active tab highlights, list markers |
| ![#5CA61F](https://via.placeholder.com/15/5CA61F/5CA61F.png) | **Spring Green** | `#5CA61F` | `rgb(92, 166, 31)` | Success banners, promotional seasonal accents |

---

### 2.2 Coffee Roast Spectrum (Product Classification)

Starbucks classifies beverages and whole-bean coffee using a calibrated 3-tier color spectrum:

| Swatch | Classification | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| ![#E6A513](https://via.placeholder.com/15/E6A513/E6A513.png) | **Blonde Roast** | `#E6A513` | Light roasts, smooth mellow flavors, morning highlights |
| ![#B15B11](https://via.placeholder.com/15/B15B11/B15B11.png) | **Medium Roast** | `#B15B11` | Balanced roasts (Pike Place, House Blend), core badges |
| ![#7A003C](https://via.placeholder.com/15/7A003C/7A003C.png) | **Dark Roast** | `#7A003C` | Bold roasts (Sumatra, Caffe Verona), rich plum tag |

---

### 2.3 Reserve & Dewata Bali Line (Craft & Luxury)

Used for Starbucks Reserve, Dewata Sanctuary, and artisanal coffee experiences:

| Swatch | Color Name | Hex Code | Role / Usage |
| :--- | :--- | :--- | :--- |
| ![#8D644B](https://via.placeholder.com/15/8D644B/8D644B.png) | **Dewata Terracotta** | `#8D644B` | Reserve brand primary, artisanal borders, headings |
| ![#D2A049](https://via.placeholder.com/15/D2A049/D2A049.png) | **Star Gold** | `#D2A049` | Starbucks Rewards star icon, tier milestones, golden accents |
| ![#E7F1BF](https://via.placeholder.com/15/E7F1BF/E7F1BF.png) | **Matcha Mist** | `#E7F1BF` | Light green tinted badges, tea callouts |

---

### 2.4 Neutrals, Typography & Surfaces

| Swatch | Color Name | Hex Code | Role / Usage |
| :--- | :--- | :--- | :--- |
| ![#382F2D](https://via.placeholder.com/15/382F2D/382F2D.png) | **Espresso Roast** | `#382F2D` | Footer bottom 8px base stripe, deep shadow boundary |
| ![#3D3935](https://via.placeholder.com/15/3D3935/3D3935.png) | **Warm Charcoal** | `#3D3935` | Primary body headings, high-contrast dark text, progress bar |
| ![#666666](https://via.placeholder.com/15/666666/666666.png) | **Muted Gray** | `#666666` | Footer links, legal disclaimers, metadata |
| ![#8A8885](https://via.placeholder.com/15/8A8885/8A8885.png) | **Stone Gray** | `#8A8885` | Hover state for muted footer links, disabled controls |
| ![#EDEEEE](https://via.placeholder.com/15/EDEEEE/EDEEEE.png) | **Border Oatmeal** | `#EDEEEE` | Soft card dividers, subtle container borders |
| ![#F7F7F7](https://via.placeholder.com/15/F7F7F7/F7F7F7.png) | **Warm Off-White** | `#F7F7F7` | Footer background, secondary banded sections |
| ![#F0F0F0](https://via.placeholder.com/15/F0F0F0/F0F0F0.png) | **Soft Gray Surface** | `#F0F0F0` | Social bar background, form input backdrops |
| ![#FFFFFF](https://via.placeholder.com/15/FFFFFF/FFFFFF.png) | **Pure White** | `#FFFFFF` | Main canvas background, primary card surfaces, navbar |

---

## 3. Typography Hierarchy & Font Families

Starbucks employs a proprietary, highly distinctive typographic system composed of geometric grotesk, bold display, and editorial serif typefaces.

```mermaid
graph TD
    A[Starbucks Typography Architecture] --> B[Core Brand UI: SoDo Sans]
    A --> C[Bold Display Headings: Pike / Knockout]
    A --> D[Editorial & Storytelling: Mercury / SoDo Serif]
    A --> E[Subtitles & Technical: Trade Gothic / Avenir]
```

### 3.1 Typefaces & Web Fallbacks

| Typeface | Classification | Real Brand Font | Web Safe / Google Fonts Fallback | Usage Context |
| :--- | :--- | :--- | :--- | :--- |
| **Primary UI Body & Nav** | Geometric Sans | `SoDoSans`, `SoDoSans-Bold` | `'Inter', 'Helvetica Neue', Arial, sans-serif` | Body copy, navigation links, buttons, form controls |
| **Impact Headlines** | Heavy Display Sans | `Pike-Bold`, `Knockout` | `'Oswald', 'Bebas Neue', 'Impact', sans-serif` | Promotional headlines, hero titles, product badges |
| **Editorial Storytelling** | Classic Book Serif | `Mercury Text G1`, `SoDoSerif-Italic` | `'Merriweather', 'Georgia', serif` | Coffee origin stories, master roaster quotes, Dewata Bali intros |
| **Subtitles & Badges** | Industrial Grotesque | `TradeGothic`, `Franklin Gothic` | `'Franklin Gothic Medium', 'Arial Narrow', sans-serif` | Microcopy, captions, secondary navigation, specifications |
| **Luxury Reserve** | Modern Humanist | `Avenir` | `'Montserrat', 'Century Gothic', sans-serif` | Reserve Dewata nav items, luxury packaging notes |

### 3.2 Font Weight & Scale Mapping

```css
/* Base Global Body */
body {
  font-family: 'SoDoSans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.71429; /* 24px line-height */
  color: #3D3935;
  background-color: #FFFFFF;
}

/* Headings Scale */
h1, .h1 {
  font-family: 'SoDoSans', 'Pike-Bold', sans-serif;
  font-size: 2.25rem; /* 36px */
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

h2, .h2 {
  font-family: 'SoDoSans', sans-serif;
  font-size: 1.625rem; /* 26px */
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

h3, .h3 {
  font-family: 'SoDoSans', sans-serif;
  font-size: 1.25rem; /* 20px */
  font-weight: 600;
  line-height: 1.35;
}

h4, .h4 {
  font-size: 0.875rem; /* 14px */
  font-weight: 600;
  line-height: 1.4;
  text-transform: uppercase;
}
```

---

## 4. UI Components & Interaction Design

### 4.1 Button System

Starbucks uses three distinct button variants depending on the context:

#### Variant 1: Core Brand Action (Pill Shape)
Used for primary call-to-actions, ordering, and modal confirms:
* **Background**: `#007042` (Siren Green)
* **Text Color**: `#FFFFFF`
* **Border Radius**: `48px` or `80px` (Full Pill)
* **Padding**: `14px 32px`
* **Font**: `SoDoSans-Bold`, `16px`–`18px`, uppercase, `letter-spacing: 0.1em`
* **Hover State**: Background `#016241`, box-shadow `0 4px 12px rgba(0, 112, 66, 0.35)`

#### Variant 2: Standard Geometric Button
Used for general interface interactions:
* **Background**: Transparent or `#007042`
* **Border**: `1px solid transparent`
* **Border Radius**: `4px`
* **Padding**: `10px 28px`
* **Text**: `font-size: 1em`, `font-weight: 600`, `letter-spacing: 0.1em`, uppercase
* **Transition**: `background-color 125ms ease-in-out`

#### Variant 3: Secondary / Ghost Button
* **Background**: `transparent`
* **Border**: `1px solid #3D3935` or `1px solid #007042`
* **Color**: `#3D3935` (or `#007042`)
* **Border Radius**: `48px`
* **Hover State**: Background `rgba(0, 112, 66, 0.08)`

---

### 4.2 Top Notification Bar
A subtle, recognizable Starbucks hallmark:
* **Height**: `10px`
* **Background**: `#007042`
* **Position**: Pinned directly to the top edge above the main navigation.

---

### 4.3 Navigation Bar
* **Background**: `#FFFFFF`
* **Padding**: `12px 24px` (expands to `20px` top padding on desktop)
* **Elevation**: `box-shadow: 0 0 5px 0 rgba(0,0,0,0.1), 0 0 1px 0 rgba(0,0,0,0.1)`
* **Nav Links**:
  * Color: `#000000` / `#212529`
  * Font: `SoDoSans`, `14px`, `font-weight: 700`, uppercase, `letter-spacing: 0.1em`
  * Hover: Background `#2A8A15`, color `#FFFFFF` (or underline with transparent background)
* **Store Locator Marker**:
  * Icon: `bi-geo-alt-fill`
  * Color: `#007042`, font-size `18px`

---

### 4.4 Megamenu (Dropdown)
* **Background**: Dark spruce/forest `#1A3C34` or dark charcoal `#212529`
* **Columns**: 4 equal columns for links (`Our Coffees`, `Reserve`, `Brew Guides`, `Ethical Sourcing`)
* **Featured Card**: Right-side highlight box with star pattern background (`/images/pattern_stars.png`), image thumbnail, and roast notes.

---

### 4.5 Cards & Imagery Guidelines
* **Border Radius**: `8px` or `12px` with `overflow: hidden`
* **Borders**: `1px solid #EDEEEE`
* **Image Aspect Ratios**:
  * Hero Banners: `16:7` desktop, `1:1` or `4:5` mobile
  * Product / Beverage Thumbnails: `1:1` square or `4:3`
  * Featured Headers: `133px x 66px` (2:1 mini banner)
* **Photography Style**:
  * Natural daylight photography with warm, soft contrast.
  * Real textures (ceramic cups, wooden tables, roasted coffee beans).
  * Fresh green botanicals and human hands holding warm beverages.

---

### 4.6 Footer Structure
* **Main Footer Surface**: `#F7F7F7`
* **Social Links Bar**: Centered social icons row on `#F0F0F0`
* **Accordion Menus**: Mobile collapsible, desktop 4-column layout
* **Bottom Legal Strip**:
  * Links: `#666666`, separated by `|` divider
  * Copyright: `12px`, `#666666`
* **Sign-off Border**: Distinctive **`8px solid #382F2D`** (Espresso Dark Brown) at the very bottom of the viewport.

---

## 5. Official Brand Assets & Resource Links

### 5.1 Logos & Icons
* **Main Siren Logo**: `https://www.starbucks.co.id/image/logo.png`
* **Favicon**: `https://www.starbucks.co.id/favicon.ico`
* **Apple Touch Icon**: `https://www.starbucks.co.id/favicon.png`
* **Background Pattern (Stars)**: `https://www.starbucks.co.id/images/pattern_stars.png`
* **Starbucks Star Reward Icon**: `https://www.starbucks.co.id/images/star.png`
* **Halal Certification Badge**: `https://www.starbucks.co.id/image/halal.png`
* **ISO Certification Badge**: `https://www.starbucks.co.id/image/iso.png`

### 5.2 Font Endpoints (Hosted on Starbucks ID CDN)
* **SoDo Sans Regular**: `https://www.starbucks.co.id/fonts/SoDoSans-Regular.woff`
* **SoDo Sans Bold**: `https://www.starbucks.co.id/fonts/SoDoSans-Bold.woff`
* **SoDo Serif Italic**: `https://www.starbucks.co.id/fonts/SoDoSerif-Italic.otf`
* **Pike Bold**: `https://www.starbucks.co.id/fonts/Pike-Bold.otf`
* **Knockout**: `https://www.starbucks.co.id/fonts/Knockout.otf`
* **Trade Gothic**: `https://www.starbucks.co.id/fonts/TradeGothic.otf`
* **Mercury Text G1**: `https://www.starbucks.co.id/fonts/Mercury-TextG1Roman.ttf`

---

## 6. Implementation Code for Your Project

### 6.1 Complete CSS Variables (`tokens.css`)

```css
:root {
  /* Brand Greens */
  --sbux-green-primary: #007042;
  --sbux-green-dark: #016241;
  --sbux-green-forest: #1A3C34;
  --sbux-green-pine: #1E3932;
  --sbux-green-leaf: #2A8A15;
  --sbux-green-spring: #5CA61F;
  --sbux-green-matcha: #E7F1BF;

  /* Roast Spectrum */
  --sbux-roast-blonde: #E6A513;
  --sbux-roast-medium: #B15B11;
  --sbux-roast-dark: #7A003C;

  /* Dewata & Rewards Gold */
  --sbux-dewata-terracotta: #8D644B;
  --sbux-gold-reward: #D2A049;

  /* Neutrals & Dark Contrast */
  --sbux-black-espresso: #382F2D;
  --sbux-charcoal: #3D3935;
  --sbux-gray-text: #666666;
  --sbux-gray-muted: #8A8885;
  --sbux-border-light: #EDEEEE;
  --sbux-surface-warm: #F7F7F7;
  --sbux-surface-soft: #F0F0F0;
  --sbux-surface-pure: #FFFFFF;

  /* Typography Stacks */
  --sbux-font-sans: 'SoDoSans', -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif;
  --sbux-font-display: 'Pike-Bold', 'Knockout', 'Oswald', 'Bebas Neue', sans-serif;
  --sbux-font-serif: 'Mercury Text G1', 'SoDoSerif-Italic', 'Merriweather', Georgia, serif;
  --sbux-font-grotesk: 'TradeGothic', 'Franklin Gothic', 'Arial Narrow', sans-serif;

  /* Shadows */
  --sbux-shadow-nav: 0 0 5px 0 rgba(0, 0, 0, 0.1), 0 0 1px 0 rgba(0, 0, 0, 0.1);
  --sbux-shadow-card: 0 4px 16px rgba(0, 0, 0, 0.06);
  --sbux-shadow-hover: 0 8px 24px rgba(0, 112, 66, 0.15);

  /* Border Radii */
  --sbux-radius-sm: 4px;
  --sbux-radius-md: 8px;
  --sbux-radius-lg: 16px;
  --sbux-radius-pill: 9999px;
}
```

---

### 6.2 Tailwind CSS Configuration (`tailwind.config.js`)

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        sbux: {
          green: {
            DEFAULT: '#007042',
            dark: '#016241',
            forest: '#1A3C34',
            pine: '#1E3932',
            leaf: '#2A8A15',
            spring: '#5CA61F',
            matcha: '#E7F1BF',
          },
          roast: {
            blonde: '#E6A513',
            medium: '#B15B11',
            dark: '#7A003C',
          },
          dewata: {
            DEFAULT: '#8D644B',
          },
          gold: {
            DEFAULT: '#D2A049',
          },
          espresso: '#382F2D',
          charcoal: '#3D3935',
          surface: {
            warm: '#F7F7F7',
            soft: '#F0F0F0',
            pure: '#FFFFFF',
          },
          border: '#EDEEEE',
        },
      },
      fontFamily: {
        sans: ['SoDoSans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Pike-Bold', 'Knockout', 'Oswald', 'sans-serif'],
        serif: ['Mercury Text G1', 'SoDoSerif-Italic', 'Merriweather', 'serif'],
        grotesk: ['TradeGothic', 'Franklin Gothic', 'sans-serif'],
      },
      borderRadius: {
        pill: '9999px',
      },
      boxShadow: {
        nav: '0 0 5px 0 rgba(0, 0, 0, 0.1), 0 0 1px 0 rgba(0, 0, 0, 0.1)',
        card: '0 4px 16px rgba(0, 0, 0, 0.06)',
        cta: '0 4px 12px rgba(0, 112, 66, 0.35)',
      },
    },
  },
  plugins: [],
};
```
