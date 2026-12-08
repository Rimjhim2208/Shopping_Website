# Solstice Wear — Dual-Season Clothing Storefront

A clean, beginner-friendly **HTML, CSS, and JavaScript** clothing storefront featuring Summer and Winter apparel, real-time offer and discount evaluation, transparent checkout pricing, and printable Tax Invoice generation.

---

## Features

- **Dual-Season Catalog (8 Products)**
  - **4 Summer Apparel Items:** Amalfi Linen Resort Shirt ($68.00), Riviera Pleated Chino Shorts ($54.00), Capri Silk-Blend Midi Sundress ($96.00), Solana Crochet Knit Polo ($62.00).
  - **4 Winter Apparel Items:** Nordic Merino Cable Sweater ($118.00), Aspen Down Puffer Parka ($195.00), Belgravia Wool Overcoat ($240.00), Oslo Cashmere Turtleneck ($132.00).
  - Season filtering (`All`, `Summer`, `Winter`), size selection (`XS`–`XL` per item), and quantity inputs.

- **Real-Time Offer & Discount Engine (`calculateOffersAndTotals()`)**
  - **Winter Seasonal Offer:** Automatically applies **15% OFF** all Winter items.
  - **Summer Bundle Offer:** Automatically unlocks **20% OFF** all Summer items when **2 or more** Summer units are in the cart.
  - **All-Season Mix Bundle:** Automatically applies **$15.00 OFF** when the cart contains at least 1 Summer item and 1 Winter item.
  - **Promo Codes:**
    - `SAVE10` — 10% off the post-bundle merchandise subtotal.
    - `FLAT20` — $20.00 off when the post-bundle merchandise subtotal is **$150.00+**.

- **Transparent Pricing & Checkout Summary**
  - Each cart row displays **Original Price**, **Applied Discount**, and **Updated Total** in real time as items or quantities change.
  - Checkout summary itemizes every pricing factor:
    1. Original Price Subtotal
    2. Winter Seasonal Discount (15%)
    3. Summer Bundle Discount (20%)
    4. All-Season Mix Bundle Discount (-$15.00)
    5. Promo Code Discount (`SAVE10` / `FLAT20`)
    6. Discounted Merchandise Subtotal
    7. Shipping Fee — **Standard ($10.00, free at $120.00+ net)** or **Express ($20.00)**
    8. Estimated Sales Tax (**8%** on discounted merchandise subtotal)
    9. **Total Savings** & **Final Payable Amount**

- **Order Checkout & Printable Tax Invoice**
  - Collects customer name, email, shipping address, and payment method.
  - Generates an itemized **Tax Invoice** (`INV-XXXXXX`) with all line items, applied discounts, shipping, tax, and final payable amount.
  - Supports **Print / Save as PDF** (`window.print()`) with print-only CSS rules.

---

## Project Structure

```text
├── index.html   # Storefront layout, cart table, checkout summary, and invoice section
├── styles.css   # Responsive styling and @media print invoice rules
├── app.js       # Product catalog, cart state, offer engine, and invoice generator
└── assets/      # Product images (JPG & SVG)
```

---

## How to Run Locally

### Option 1: Open Directly in Browser
Double-click `index.html` (or open it in Chrome, Edge, or Firefox).

### Option 2: Run with Node.js (Terminal)
```bash
npx serve
```
Then open the local URL shown in the terminal (for example, `http://localhost:3000`).

---

## Tech Stack

- **HTML5** — Semantic structure and accessible form controls
- **CSS3** — Responsive Grid/Flexbox layout and `@media print` invoice formatting
- **Vanilla JavaScript (ES6)** — DOM rendering, cart state management, dynamic offer evaluation, and invoice generation
