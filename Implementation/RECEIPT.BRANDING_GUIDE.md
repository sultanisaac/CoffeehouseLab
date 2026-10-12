# FreeNow Bakery & Ice Cream - Receipt Branding & Style Guide

This document serves as the official design and development guideline for creating printed receipts (struk) for FreeNow Bakery & Ice Cream. It ensures all receipts generated from the POS system look professional, readable, and align with standard thermal printing constraints while maintaining brand consistency.

## 1. Technical Constraints & Environment
- **Target Medium**: 80mm thermal receipt printers.
- **Color Profile**: Monochrome (Black and White). Do NOT use brand colors (like Luxury Gold or Signature Red) as thermal printers cannot reproduce them.
- **Implementation**: Standard HTML and CSS printed via `window.print()`.

## 2. Typography
Thermal printers work best with highly legible, monospaced fonts to ensure columns (like prices and quantities) align perfectly.

- **Primary Font Family**: `'Courier New', Courier, monospace`
- **Base Font Size**: `12px` (optimal for 80mm width)
- **Font Weight**: 
  - Normal (`400`) for standard items and details.
  - Bold (`bold` or `700`) for emphasis (Store Name, Total, specific labels).

## 3. Layout & Structure
The receipt must follow a strict, scannable layout. 

### Standard Width
- Set the `body` width to `80mm` to ensure the layout matches the physical paper roll.
- Remove default margins (`margin: 0`) and add slight padding (`padding: 10px`) so text doesn't touch the very edge of the paper.

### Alignment
- **Left-aligned**: Item names, labels.
- **Right-aligned**: Prices, sub-totals, and values.
- **Center-aligned**: Header (Store Name), Footer (Thank you message).

### Dividers
Use minimal CSS borders to separate sections clearly.
- **Dashed Divider**: `<div style="border-bottom: 1px dashed #000; margin: 8px 0;"></div>` (used between items, header, and totals).
- **Solid Divider**: `<div style="border-bottom: 1px solid #000; margin: 8px 0;"></div>` (used before the final grand total).

## 4. Required Receipt Sections
Every receipt must contain the following structural blocks:

### A. Header
- **Store Name**: Centered, Bold, larger font (e.g., `16px`).
- **Receipt Meta**: Transaction ID / Order Number, Date, and Time.

### B. Customer & Order Info (Table Format)
- Customer Name
- Payment Status (e.g., PAID)
- Order Type (Pickup vs. Delivery)

### C. Itemized List
- **Quantity & Product Name**: Grouped on the first line (e.g., `3x Strawberry Shake`).
- **Prices**: Base price on the left, total line price on the right.
- **Toppings/Modifiers**: Indented (`padding-left: 20px`), smaller font size (`10px`).

### D. Totals
- **Subtotal**: Showing the number of items.
- **Delivery/Extra Fees**: If applicable.
- **Grand Total**: Bolded, clear, and right-aligned.

### E. Footer
- Thank you message (e.g., "Terima kasih atas kunjungan Anda!").
- Centered at the bottom of the receipt.

## 5. Sample CSS Boilerplate
When creating a new receipt template, always start with this base CSS:

```css
body {
  font-family: 'Courier New', Courier, monospace;
  font-size: 12px;
  margin: 0;
  padding: 10px;
  width: 80mm;
  color: #000;
}
.text-center { text-align: center; }
.text-right { text-align: right; }
.font-bold { font-weight: bold; }
.divider { border-bottom: 1px dashed #000; margin: 8px 0; }
.solid-divider { border-bottom: 1px solid #000; margin: 8px 0; }
table { width: 100%; border-collapse: collapse; }
td { vertical-align: top; padding: 2px 0; }
```
