# ✨ LuxeAura — High-End Luxury Fashion & Fragrance Storefront

[![Live Preview](https://img.shields.io/badge/Demo-Live_Storefront-D4AF37?style=for-the-badge&logo=google-chrome&logoColor=white)](https://github.com/syedmuhammadshah510/LuxeAura)
[![Firebase](https://img.shields.io/badge/Backend-Firebase_Firestore_%26_Auth-FFA000?style=for-the-badge&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Responsive](https://img.shields.io/badge/Design-Fully_Responsive-22C55E?style=for-the-badge&logo=css3&logoColor=white)](#-multi-breakpoint-responsiveness)

> **LuxeAura** is an international luxury fashion maison and bespoke digital flagship dedicated to the art of handcrafted Italian leather accessories and rare niche perfumery. Designed with an opulent obsidian and warm champagne-gold aesthetic, fluid animations, real-time Firebase backend integration, and a dedicated administration portal.

---

## 🌟 Key Highlights & Feature Matrix

### 👜 1. Customer Storefront
- **Curated Haute Catalog**: Complete showcase of 38 signature handcrafted bags and compounded extrait de parfums.
- **Dynamic Category Filtering & Sorting**: Instant client-side search, real-time category filtering (Handbags vs. Perfumes), and multi-criteria sorting (Price, Rating, Name).
- **Interactive Quick View & Product Detail**:
  - Image galleries with high-resolution thumbnail switching.
  - Interactive variant selection (Leather Colorways & Fragrance Flacon Sizes).
  - Olfactory pyramid breakdowns, artisan specifications, and accordion tabs.
- **Concierge Shopping Bag & Wishlist**:
  - Real-time slide-out shopping bag drawer.
  - Dynamic free shipping progress bar (Complimentary Express Shipping over $250).
  - Instant item deletion, quantity increments, and live navbar badges.
  - LocalStorage persistence with auto-healing data sanitization.
- **VIP Patron Authentication**:
  - Firebase Auth integration for seamless user registration and login.
  - Real-time profile state with personalized patron greeting dropdown.

---

### 💳 2. Seamless Express Checkout & Confirmation
- **Multi-Step Checkout Flow**:
  - Step 1: Shipping Address & Contact details.
  - Step 2: Courier method selection (Standard, Express, Concierge White-Glove).
  - Step 3: Secure card payment form with live formatting and validation.
- **Order Generation & Confirmation**:
  - Generates unique tracking numbers (`LX-XXXXXX`).
  - Saves completed orders directly to Firebase Cloud Firestore.
  - Printable luxury receipt invoice and delivery timeline tracker.

---

### 👑 3. Protected Maison Administration Portal
- **Dashboard Overview**:
  - Live revenue analytics, total order volume, and VIP customer counts.
  - Real-time transaction feed with direct status indicators.
- **Product Catalog Management**:
  - Full CRUD capabilities connected to Cloud Firestore.
  - Add new creations with title, category, price, stock, options, and cover image.
  - Edit existing creations and remove archived products.
- **Order Fulfillment Center**:
  - Search and filter orders by status (`Processing`, `Shipped`, `Delivered`).
  - Update shipment status in real time.
- **Role-Based Access Control (RBAC)**:
  - Strict security guard (`admin-auth.js`) actively verifies user roles.
  - Non-admin customers receive an opulent **403 Forbidden: Restricted Maison Area** barrier and are automatically redirected back to the storefront.

---

## 📱 Multi-Breakpoint Responsiveness

The platform is designed and optimized across 5 distinct viewport tiers with zero horizontal overflow:

| Viewport Tier | Resolution | Optimized Behaviors |
|---|---|---|
| **Small Mobile** | `320px – 480px` | Compact header, single-column product view, 3-column hero stats, touch-friendly tap targets. |
| **Large Mobile** | `481px – 767px` | Hamburger drawer active, 2-column product grid (`repeat(2, 1fr)`), stacked checkout form. |
| **Tablet** | `768px – 1024px` | Off-canvas admin sidebar, 2–3 column product catalog, touch-optimized filters. |
| **Standard Desktop** | `1025px – 1439px` | Full horizontal navbar, fixed 260px admin sidebar, 3–4 column product grid. |
| **Ultra-Wide / 4K** | `1440px and up` | Centered max-width containers (`1520px` – `1600px`) preventing awkward content stretching. |

---

## 🛠️ Technology Stack

- **Frontend Core**: Semantic HTML5, Vanilla JavaScript (ES6+ Modules)
- **Styling Architecture**: Vanilla CSS3 Custom Properties (Design System Tokens, Glassmorphism, Fluid Typography `clamp()`)
- **Backend & Database**: Google Firebase Cloud Firestore & Firebase Authentication (v10.x Compat)
- **Typography**: Google Fonts (*Cormorant Garamond*, *Playfair Display*, *Plus Jakarta Sans*, *Montserrat*)
- **Icons**: FontAwesome 6.5 Pro Suite

---

## 📁 Repository Structure

```
LuxeAura/
├── admin/                         # Maison Administration Portal
│   ├── css/
│   │   └── admin.css              # Dark luxury admin dashboard stylesheet
│   ├── js/
│   │   ├── admin-auth.js          # Role-based access control & security guard
│   │   ├── admin-dashboard.js     # Overview metrics & chart analytics
│   │   ├── admin-orders.js        # Order fulfillment & status updater
│   │   └── admin-products.js      # Product catalog Firestore CRUD manager
│   ├── index.html                 # Admin Dashboard Overview
│   ├── orders.html                # Admin Orders Management
│   └── products.html              # Admin Product Management
├── css/
│   └── main.css                   # Global design system & multi-breakpoint responsive styles
├── js/
│   ├── auth.js                    # Firebase Authentication & Patron Loyalty manager
│   ├── firebase-config.js         # Firebase project credentials & SDK initialization
│   ├── main.js                    # Storefront UI, drawer controls, Quick View, and tabs
│   ├── product-detail.js          # Product detail view renderer & variant manager
│   ├── products.js                # Product service & synchronous data resolver
│   └── store.js                   # Cart, wishlist, storage engine & checkout logic
├── Images/                        # Curated luxury fashion & perfume photography
├── index.html                     # Main Storefront Homepage
├── shop.html                      # Complete Product Catalog (38 Creations)
├── handbags.html                  # Handbags Collection
├── perfumes.html                  # Niche Fragrances Collection
├── product-detail.html            # Dynamic Product Detail Page
├── cart.html                      # Full Shopping Bag Page
├── checkout.html                  # 3-Step Express Checkout
├── confirmation.html              # Order Confirmation & Receipt
├── login.html                     # Patron Sign In
├── signup.html                    # Patron Registration
└── README.md                      # Project Documentation
```

---

## 🚀 Getting Started Locally

### Prerequisites
- Modern web browser (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge)
- Any local static web server (e.g. Python `http.server`, Node `http-server`, Live Server)

### Installation & Execution

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/syedmuhammadshah510/LuxeAura.git
   cd LuxeAura
   ```

2. **Launch Local Web Server**:
   Using Python:
   ```bash
   python -m http.server 8080
   ```
   Or using Node.js:
   ```bash
   npx serve .
   ```

3. **Open in Browser**:
   - Customer Storefront: [http://localhost:8080/index.html](http://localhost:8080/index.html)
   - Maison Admin Dashboard: [http://localhost:8080/admin/index.html](http://localhost:8080/admin/index.html)

---

## 🔒 Security & Admin Access

- **Master Administrator**: Pre-configured for administrative oversight.
- **Customer Role**: Registered users are assigned the `customer` role and cannot view or access the `/admin/` portal.

---

## 📄 License
This project is proprietary and maintained for **LuxeAura Haute Luxury Inc.** All rights reserved.
