# Coffeehouse Lab — Admin, Branch POS & Receipt Brand Transformation Plan

> **Document Version:** 1.0.0 (Draft for review)
> **Brand Guidelines Reference:** [`Implementation/BRANDING.md`](file:///e:/GitHub%20(sultan.isaac26@gmail.com)/CoffeehouseLab/Implementation/BRANDING.md)
> **Companion Plan:** [`Implementation/NewBranding.md`](file:///e:/GitHub%20(sultan.isaac26@gmail.com)/CoffeehouseLab/Implementation/NewBranding.md) (public pages — completed)
> **Logo Asset:** `public/Logo/CoffehouseLab.jpg`
> **Scope:** Internal / staff-facing surfaces: Admin Panel, Branch POS (Kasir), Branch Dashboard, Branch Revenue, and the printed/digital receipt.

---

## 1. Goals & Decisions

| # | Decision | Source |
|---|---|---|
| 1 | Rebrand from *FreeNow* (red/gold/brown `#A60A0C` / `#C8A36E` / `#362321`) to **Coffeehouse Lab** (Siren Green design language). | User |
| 2 | Replace every `Logo/freenow.jpeg` with **`/Logo/CoffehouseLab.jpg`**. | User |
| 3 | `/[branch]` page = the **Kasir POS** (cashier screen). | User (confirmed) |
| 4 | **All UI text in English.** Route names (`/pendapatan`, `/cabang`, `/produk`) are **kept unchanged** to avoid breaking links. | User (confirmed) |
| 5 | This document is **plan only**. Implementation starts after user approval. | User (confirmed) |
| 6 | **`/login` page included:** rebrand with `/Logo/CoffehouseLab.jpg` and Siren Green styling. | User (confirmed) |
| 7 | **Sidebar theme:** Clean **Light theme** (white backdrop, Siren Green `#007042` active highlights & soft tint). | User (confirmed) |
| 8 | **Receipt formatting:** English date locale (`en-GB`, e.g. "15 Oct 2026, 16:30") and English labels. | User (confirmed) |
| 9 | **Database & Seed Content:** Update fallback/seed references mentioning FreeNow to **Coffeehouse Lab**. | User (confirmed) |

---

## 2. Scope Matrix

| Area | Route | Primary Files |
|---|---|---|
| Admin shell | all `/admin/*` | `src/app/admin/layout.tsx`, `src/components/admin/AdminSidebar.tsx`, `src/components/admin/AdminPinGuard.tsx` |
| Admin Dashboard | `/admin` | `src/app/admin/AdminDashboardClient.tsx`, `page.tsx` |
| Admin Revenue | `/admin/pendapatan` | `src/app/admin/pendapatan/PendapatanClient.tsx`, `page.tsx` |
| Admin Menu | `/admin/menu` | `ProductListClient.tsx`, `CategoryManageModal.tsx`, `ToppingManageModal.tsx`, `MenuGuideModal.tsx`, `page.tsx` |
| Admin Website | `/admin/website` | `WebsiteClient.tsx`, `CareerSettings.tsx`, `EventPromoSettings.tsx`, `InstagramSettingsForm.tsx`, `PromoPopupSettings.tsx`, `TestimonialSettings.tsx` |
| Admin Settings | `/admin/settings` | `AdminAccessSettings.tsx`, `BranchAccountsSettings.tsx`, `BranchSettings.tsx`, `page.tsx` |
| Admin Branches | `/admin/cabang` | `page.tsx`, `BranchGuideModal.tsx` |
| Admin Branch Detail | `/admin/cabang/[branchId]` | `BranchDashboardClient.tsx`, `page.tsx` |
| Branch shell | all `/[branchId]/*` | `layout.tsx`, `BranchSidebar.tsx`, `BranchContext.tsx` |
| Branch POS (Kasir) | `/[branchId]` | `BranchPosClient.tsx`, `page.tsx` |
| Branch Dashboard | `/[branchId]/dashboard` | `dashboard/BranchDashboardClient.tsx`, `page.tsx` |
| Branch Revenue | `/[branchId]/pendapatan` | `pendapatan/BranchPendapatanLock.tsx`, `page.tsx` |
| Receipts | — | `src/lib/printUtils.ts` (thermal print), `src/components/admin/OrderDetailsModal.tsx`, `src/app/(public)/checkout/receipt/[orderId]/page.tsx` |
| Login (bonus, shares logo) | `/login` | `src/app/login/page.tsx` — *to confirm, see §9* |

### 2.1 Legacy-Brand Audit (matches of `#A60A0C`, `#C8A36E`, `#362321`, `#F8F3E8`, `#5a3b38`, `FreeNow`)

| File | Hits | File | Hits |
|---|---|---|---|
| `admin/cabang/BranchGuideModal.tsx` | 63 | `admin/website/EventPromoSettings.tsx` | 34 |
| `admin/menu/MenuGuideModal.tsx` | 54 | `admin/AdminDashboardClient.tsx` | 32 |
| `admin/settings/BranchSettings.tsx` | 41 | `admin/menu/ProductListClient.tsx` | 37 |
| `admin/layout.tsx` | 15 | `admin/website/PromoPopupSettings.tsx` | 15 |
| `admin/pendapatan/PendapatanClient.tsx` | 14 | `admin/website/CareerSettings.tsx` | 14 |
| `admin/website/TestimonialSettings.tsx` | 13 | `components/admin/OrderDetailsModal.tsx` | 13 |
| `admin/website/InstagramSettingsForm.tsx` | 12 | `settings/AdminAccessSettings.tsx` / `BranchAccountsSettings.tsx` | 8 / 8 |
| `admin/menu/ToppingManageModal.tsx` | 7 | `admin/menu/CategoryManageModal.tsx` | 6 |
| `components/admin/AdminPinGuard.tsx` | 6 | `components/admin/AdminSidebar.tsx` | 5 |
| `lib/printUtils.ts` | 3 | `admin/website/WebsiteClient.tsx`, `settings/page.tsx` | 2 / 1 |

> Branch routes (`src/app/[branchId]/*`) use hard-coded styling not caught by this pattern; they get a dedicated pass in Step 8–10.

---

## 3. Design System for Operations UI

Admin/POS UIs prioritise **density, legibility and speed**. We adopt the Coffeehouse Lab tokens but with a calmer, tool-oriented application.

### 3.1 Color Mapping (Old → New)

| Role | Old (FreeNow) | New (Coffeehouse Lab) |
|---|---|---|
| Primary action / active nav text | `#A60A0C` / `#C8A36E` | `#007042` Siren Green |
| Primary hover | darker red | `#016241` Deep House Green |
| Active nav background | `#F8F3E8` | `rgba(0,112,66,0.08)` / `#E7F1BF` Matcha Mist |
| Headings / dark text | `#362321` | `#1E3932` (headings) / `#3D3935` (body) |
| Secondary body text | `#5a3b38` | `#666666` |
| Page background | `#F5F7FB` | `#F7F7F7` Warm Off-White |
| Card surface | `#FFFFFF` + gray border | `#FFFFFF` + `1px #EDEEEE` |
| Success | green | `#5CA61F` Spring Green |
| Warning / pending | amber | `#E6A513` Blonde Roast |
| Danger | red | `#7A003C` Dark Roast (destructive) |
| Accent / highlight | gold `#C8A36E` | `#D2A049` Star Gold |
| Sidebar dark variant (optional) | — | `#1E3932` Dark Pine |
| Signature stripe | — | `#382F2D` Espresso (8px bottom / receipt divider) |

### 3.2 Shared Patterns
* **Top accent bar:** 10px `#007042` pinned above the admin/branch shell.
* **Buttons:** primary = `rounded-full` Siren Green; secondary = 1px outline `#007042`; destructive = `#7A003C`.
* **Cards:** `rounded-2xl`, `border #EDEEEE`, shadow `0 4px 16px rgba(0,0,0,0.06)`.
* **Inputs:** `#F7F7F7` fill, focus ring `#007042`.
* **Status badges:** map to roast spectrum (Paid = Spring Green, Pending = Blonde, Failed/Cancelled = Dark Roast, Processing = Medium Roast).
* **Typography:** `Inter` for UI; `Oswald`-style display only for large KPI numbers/headlines (optional).
* **Charts (if any):** Siren Green primary series, Medium Roast `#B15B11` secondary, Star Gold tertiary.

### 3.3 Logo Treatment
* Component: `next/image` with `src="/Logo/CoffehouseLab.jpg"`, `alt="Coffeehouse Lab"`, `object-cover`, circular/rounded crop.
* Sizes: sidebar 40px, mobile header 32px, login 72px, receipt 150px wide (print, grayscale-safe).
* Wordmark next to logo: **Coffeehouse<span green>Lab</span>** with sub-label "Admin Panel" / "Branch POS".

---

## 4. Implementation Roadmap

```mermaid
graph TD
    S0[Step 0: Shared tokens + logo + sidebar + shell] --> S1[Step 1: /admin Dashboard]
    S1 --> S2[Step 2: /admin/pendapatan]
    S2 --> S3[Step 3: /admin/menu + modals]
    S3 --> S4[Step 4: /admin/website]
    S4 --> S5[Step 5: /admin/settings]
    S5 --> S6[Step 6: /admin/cabang]
    S6 --> S7[Step 7: /admin/cabang/branchId]
    S7 --> S8[Step 8: Branch shell + POS /branchId]
    S8 --> S9[Step 9: /branchId/dashboard]
    S9 --> S10[Step 10: /branchId/pendapatan]
    S10 --> S11[Step 11: Receipts]
    S11 --> S12[Step 12: QA + English copy sweep]
```

### Step 0 — Global Foundation (Admin Shell)
* **Files:** `src/app/globals.css`, `src/app/admin/layout.tsx`, `src/components/admin/AdminSidebar.tsx`, `src/components/admin/AdminPinGuard.tsx`.
* Add admin utility classes (`.admin-card`, `.admin-btn-primary`, `.admin-btn-outline`, `.status-badge-*`) in `globals.css` using existing `sbux-*` tokens.
* Replace both `freenow.jpeg` usages in `admin/layout.tsx` (mobile header + sidebar) with the new logo.
* Rename brand text: "FreeNow." → "Coffeehouse**Lab**"; "Admin Panel" stays.
* Translate nav: **Dashboard**, **Revenue** (`/admin/pendapatan`), **Menu**, **Website**, **Settings** (`/admin/settings`), **Branches** section label.
* Restyle active/hover states, add 10px top accent bar, `#F7F7F7` page background.
* Restyle `AdminPinGuard` (PIN lock screen): logo, green primary button, English copy ("Enter admin PIN").

### Step 1 — `/admin` Dashboard
* **Files:** `AdminDashboardClient.tsx`, `page.tsx`.
* KPI cards → white cards with green icon chips; revenue figures in `#1E3932`.
* Order list/status badges → roast-spectrum mapping.
* English copy (e.g., "Today's Revenue", "Total Orders", "Recent Orders", "Pending Payments").
* Notification bell / filters restyled with green focus rings.

### Step 2 — `/admin/pendapatan` (Revenue)
* **Files:** `PendapatanClient.tsx`, `page.tsx`.
* Page title → **Revenue**. Date-range filters, export buttons → pill/outline variants.
* Tables: `#F7F7F7` header, `#EDEEEE` row dividers, English column names (Order No., Customer, Branch, Method, Amount, Fee, Net, Status).
* Summary tiles: Gross, Fees, Net, Cash vs. Online.

### Step 3 — `/admin/menu`
* **Files:** `page.tsx`, `ProductListClient.tsx`, `CategoryManageModal.tsx`, `ToppingManageModal.tsx`, `MenuGuideModal.tsx`, `actions.ts` (toast/error strings only).
* Product grid/table → new card style; availability toggle in Siren Green.
* Category / Topping modals → rounded-2xl, green primary actions.
* `MenuGuideModal.tsx` (54 hits) → re-themed and **content rewritten for coffeehouse** (beverages, roast levels, add-ons instead of bakery/ice-cream examples). Cross-check [`MENU_GUIDE.md`](file:///e:/GitHub%20(sultan.isaac26@gmail.com)/CoffeehouseLab/Implementation/MENU_GUIDE.md).
* Optional: add roast-level badge field *(only if schema supports it — not in this scope otherwise)*.

### Step 4 — `/admin/website`
* **Files:** `WebsiteClient.tsx`, `CareerSettings.tsx`, `EventPromoSettings.tsx`, `InstagramSettingsForm.tsx`, `PromoPopupSettings.tsx`, `TestimonialSettings.tsx`.
* Tab bar → pill tabs with Siren Green active state.
* Replace bakery/ice-cream placeholder texts with coffeehouse examples; translate all labels/help text/toasts to English.

### Step 5 — `/admin/settings`
* **Files:** `page.tsx`, `AdminAccessSettings.tsx`, `BranchAccountsSettings.tsx`, `BranchSettings.tsx`.
* Section cards restyled; destructive actions in Dark Roast.
* English copy ("Admin Access", "Branch Accounts", "Branch Settings"). Remove "FreeNow Bakery" defaults in branch settings placeholders.

### Step 6 — `/admin/cabang` (Branches)
* **Files:** `page.tsx`, `BranchGuideModal.tsx` (63 hits).
* Branch cards → location card pattern (`bi-geo-alt-fill` / Lucide `MapPin` in green).
* `BranchGuideModal.tsx` → re-themed and rewritten in English; cross-check [`BRANCH_GUIDE.md`](file:///e:/GitHub%20(sultan.isaac26@gmail.com)/CoffeehouseLab/Implementation/BRANCH_GUIDE.md).

### Step 7 — `/admin/cabang/[branchId]`
* **Files:** `cabang/[branchId]/BranchDashboardClient.tsx`, `page.tsx`.
* Branch-scoped KPIs, orders list and receipt reprint button restyled; English copy.

### Step 8 — Branch Shell + Kasir POS (`/[branchId]`)
* **Files:** `layout.tsx`, `BranchSidebar.tsx`, `BranchContext.tsx`, `BranchPosClient.tsx`, `page.tsx`.
* `BranchSidebar.tsx`: replace both `freenow.jpeg` instances; nav → **POS**, **Dashboard**, **Revenue**; branch name under wordmark.
* POS layout: product grid cards (1:1 thumb, green "Add" pill), category chips (pill), cart panel on right with `#F7F7F7` surface, sticky green **Charge / Pay** pill button.
* Customization modal (toppings/options) → rounded-2xl, green primary.
* Payment step: Cash vs. Online (QRIS/Xendit) options with clear active state; English copy ("Cash", "Online Payment", "Order Type: Takeaway").
* Touch targets ≥ 44px (tablet-friendly).

### Step 9 — `/[branchId]/dashboard`
* **Files:** `dashboard/BranchDashboardClient.tsx`, `page.tsx`.
* Live order queue board: status columns colored by roast spectrum; actions (Accept / Ready / Complete) as pill buttons; English copy.

### Step 10 — `/[branchId]/pendapatan`
* **Files:** `pendapatan/BranchPendapatanLock.tsx`, `page.tsx`.
* PIN lock screen → branded (logo, green). Revenue summary and table follow Step 2 patterns; English copy ("Branch Revenue").

### Step 11 — Receipts
* **Files:** `src/lib/printUtils.ts`, `src/components/admin/OrderDetailsModal.tsx`, `src/app/(public)/checkout/receipt/[orderId]/page.tsx`.
* `printUtils.ts`:
  * Logo → `/Logo/CoffehouseLab.jpg`, alt "Coffeehouse Lab".
  * Default `branchName` → `"Coffeehouse Lab"`.
  * Strings to English: `No. Struk` → *Receipt No.*, `Pelanggan` → *Customer*, `No. HP` → *Phone*, `Pembayaran` → *Payment*, `Tipe` → *Type*, `Ambil di Toko` → *Pickup*, totals/fees/footer lines → English; `toLocaleString('id-ID')` → `'en-GB'` (keep IDR currency format via `formatIDR`).
  * Footer: "Thank you for visiting Coffeehouse Lab ☕" + website/Instagram handle; Espresso `#382F2D` solid divider style (monochrome-safe for thermal printers).
  * Keep 80mm width and monospace layout.
* `OrderDetailsModal.tsx` (13 hits): re-theme + English copy + status badge mapping.
* Digital receipt page `/checkout/receipt/[orderId]`: aligns with new brand (verify it was covered in public rebrand; fix leftover Indonesian/legacy styles).

### Step 12 — QA & Copy Sweep
* Grep for leftovers: `FreeNow`, `freenow`, `#A60A0C`, `#C8A36E`, `#362321`, `#F8F3E8`, `#5a3b38`, `Bakery`, `Ice Cream`.
* Grep for Indonesian strings in admin/branch (`Simpan`, `Hapus`, `Batal`, `Pesanan`, `Pendapatan` (labels), `Pengaturan`, `Cabang` (labels), `Kasir`, `Berhasil`, `Gagal`).
* `npx tsc --noEmit` and manual walkthrough of every route listed in §2 (desktop + tablet + mobile).
* Print test: thermal 80mm preview from `printUtils`.

---

## 5. English Copy Glossary (Admin/Branch)

| Indonesian | English |
|---|---|
| Pendapatan | Revenue |
| Pengaturan | Settings |
| Cabang | Branches / Branch |
| Kasir | POS / Cashier |
| Pesanan | Orders |
| Pelanggan | Customer |
| Simpan / Batal / Hapus | Save / Cancel / Delete |
| Berhasil / Gagal | Success / Failed |
| Struk | Receipt |
| Ambil di Toko | Pickup |
| Tunai | Cash |
| Lunas / Menunggu | Paid / Pending |

> Route paths remain `/pendapatan`, `/cabang`.

---

## 6. Execution Timeline & Verification

| Phase | Milestone | Deliverable | Verification |
|---|---|---|---|
| **Phase 0** | Admin shell + tokens + logo | `globals.css`, `admin/layout.tsx`, `AdminSidebar`, `AdminPinGuard` | New logo, top bar, English nav |
| **Phase 1** | `/admin` | `AdminDashboardClient` | KPI cards, badges on-brand |
| **Phase 2** | `/admin/pendapatan` | `PendapatanClient` | Table + filters on-brand |
| **Phase 3** | `/admin/menu` | Product list + modals + guide | CRUD still works, English copy |
| **Phase 4** | `/admin/website` | 6 settings components | All tabs themed |
| **Phase 5** | `/admin/settings` | 3 settings components | Saves work, English copy |
| **Phase 6** | `/admin/cabang` | Page + guide modal | Branch cards on-brand |
| **Phase 7** | `/admin/cabang/[branchId]` | Branch detail dashboard | Data intact, themed |
| **Phase 8** | Branch shell + POS | `BranchSidebar`, `BranchPosClient` | Full order flow tested (cash + online) |
| **Phase 9** | `/[branchId]/dashboard` | Order queue | Status actions work |
| **Phase 10** | `/[branchId]/pendapatan` | PIN lock + revenue | PIN flow + totals correct |
| **Phase 11** | Receipts | `printUtils`, `OrderDetailsModal`, receipt page | Print preview 80mm correct |
| **Phase 12** | QA sweep | Grep + tsc + walkthrough | Zero legacy tokens/text |

---

## 7. Risks & Guardrails
* **No behavioural changes:** styling + copy only; server actions, API routes, Redis/DB logic untouched (only user-visible strings inside them are translated).
* **Route stability:** no renaming of folders/routes.
* **Print safety:** receipt must remain monochrome-friendly; logo is a JPG — verify contrast on thermal printers (fallback: CSS `filter: grayscale(1) contrast(1.2)`).
* **Large guide modals** (`MenuGuideModal`, `BranchGuideModal`) need content rewrite, not just color swaps.
* **Data strings:** existing DB records (category names, branch names) may still be in Indonesian/FreeNow — out of scope unless requested.

## 8. Out of Scope
* Renaming routes, DB schema changes, new features (e.g., roast-level field), public pages (already done).

## 9. Resolved Decisions
1. **`/login` Page:** Included in rebrand — new logo `/Logo/CoffehouseLab.jpg`, Siren Green button and accents, English copy.
2. **Sidebar Style:** **Light theme** (clean white background with Siren Green `#007042` active highlights and subtle green tint `rgba(0,112,66,0.08)` / `#E7F1BF`) for maximum legibility and tool ergonomics.
3. **Receipt Date Locale:** Formatted in English (`en-GB`, e.g., "15 Oct 2026, 16:30") alongside English field labels and thank-you note.
4. **Database & Seed Content:** Update fallback/seed references and store names mentioning "FreeNow" to **Coffeehouse Lab** / **CoffeeHouseLab**.

---

*Authored by Antigravity IDE for Coffeehouse Lab.*
