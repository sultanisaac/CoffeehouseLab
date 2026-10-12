# FreeNow Bakery & Ice Cream - Email Branding Guide

This document serves as the official branding guideline for creating HTML emails and other digital communication materials for FreeNow Bakery & Ice Cream. Adhering to these guidelines ensures a consistent, professional, and premium brand experience for all customers.

## 1. Brand Identity & Voice
- **Brand Personality**: Premium, Warm, Professional, and Appetizing.
- **Tone of Voice**: Friendly but polite. Use Indonesian standard language (Bahasa Indonesia yang baik) combined with modern, engaging copywriting.
- **Target Audience**: Pastry lovers, event organizers (for custom cakes), and families looking for premium quality baked goods and ice cream.

## 2. Color Palette
To maintain the premium bakery feel, always use the following hex codes for styling:

| Color Name | Hex Code | Usage in Email |
| :--- | :--- | :--- |
| **Luxury Gold** | `#C8A36E` | Primary buttons, highlights, borders, and active states. |
| **Signature Red** | `#A60A0C` | Alerts, critical notifications, and high-emphasis CTAs. |
| **Coffee Brown** | `#362321` | Main headings (`h1`, `h2`), primary text, and footer background. |
| **Soft Beige** | `#F8F3E8` | Secondary backgrounds, highlighted sections, or card backgrounds. |
| **Light Grayish Blue** | `#F5F7FB` | Main email body background (outside the email container). |
| **Pure White** | `#FFFFFF` | Email container background to keep text clean and readable. |

## 3. Typography
HTML emails must rely on web-safe fallback fonts since custom fonts (like Google Fonts) are often blocked by email clients (Gmail, Outlook).

- **Font Family (Fallback Stack)**: 
  `font-family: 'Outfit', 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;`
- **Headings (H1, H2, H3)**: 
  - Color: `#362321`
  - Font Weight: `700` (Bold)
- **Body Text**:
  - Color: `#5a3b38` (Slightly softer brown for readability)
  - Font Weight: `400` (Normal)
  - Line Height: `1.6`

## 4. Email HTML/CSS Style References
When building HTML emails, always use inline styles. Below are the standard components you can copy/paste:

### A. Main Email Wrapper (Body Background)
```html
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F5F7FB; padding: 40px 0;">
  <tr>
    <td align="center">
      <!-- Container goes here -->
    </td>
  </tr>
</table>
```

### B. White Content Container
```html
<table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(54, 35, 33, 0.08); font-family: 'Outfit', 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;">
  <tr>
    <td style="padding: 40px;">
      <!-- Content goes here -->
    </td>
  </tr>
</table>
```

### C. Headings & Typography
```html
<!-- H1 (e.g. for Welcome, Confirmation) -->
<h1 style="color: #362321; font-size: 24px; font-weight: 700; margin: 0 0 20px 0; text-align: center;">
  Terima Kasih Atas Lamaran Anda!
</h1>

<!-- Standard Body Text -->
<p style="color: #5a3b38; font-size: 15px; line-height: 1.6; margin: 0 0 20px 0;">
  Halo Budi, kami telah menerima aplikasi lamaran Anda untuk posisi Head Pastry Chef.
</p>

<!-- Highlighted Text or Details -->
<p style="color: #362321; font-size: 15px; font-weight: 600; margin: 0 0 10px 0;">
  Posisi yang Dilamar: <span style="color: #A60A0C;">Head Pastry Chef</span>
</p>
```

### D. Divider Line
```html
<hr style="border: none; border-top: 1px solid rgba(200, 163, 110, 0.2); margin: 30px 0;" />
```

### E. Primary Button (Red)
```html
<table cellpadding="0" cellspacing="0" border="0" style="margin: 30px auto;">
  <tr>
    <td align="center" bgcolor="#A60A0C" style="border-radius: 12px;">
      <a href="https://freenowbakery.com" target="_blank" style="display: inline-block; padding: 14px 28px; color: #FFFFFF; font-size: 15px; font-weight: 600; text-decoration: none;">
        Kunjungi Website Kami
      </a>
    </td>
  </tr>
</table>
```

### F. Footer Section (Dark Brown)
```html
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #362321; padding: 30px;">
  <tr>
    <td align="center">
      <p style="color: #F8F3E8; font-size: 13px; line-height: 1.5; margin: 0;">
        <strong>FreeNow Bakery & Ice Cream</strong><br/>
        Jl. Boulevard Makassar No. 123<br/>
        © 2026 FreeNow Bakery. All rights reserved.
      </p>
    </td>
  </tr>
</table>
```

## 5. Golden Rules for Email Dev
1. **Always use inline styles**. Do not use `<style>` blocks in the head (they get stripped by many email clients).
2. **Use Tables for layouts**. Flexbox and CSS Grid do not work reliably in Outlook or older email clients.
3. **Use Absolute Paths for Images**. E.g., `https://your-domain.com/logo.png`.
4. **Keep it Responsive**. Set standard container width to `600px`, which is the sweet spot for both desktop and mobile reading.
