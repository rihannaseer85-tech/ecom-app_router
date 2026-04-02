# LUMIÈRE — Next.js E-Commerce App

A modern, elegantly designed fashion e-commerce application built with Next.js 14.

## Tech Stack

- **Next.js 14** — App Router, TypeScript
- **Tailwind CSS** — Styling
- **React Context** — Cart state management
- **Lucide React** — Icons
- **Google Fonts** — Cormorant Garamond + DM Sans

## Features

- 🛍️ **Product catalog** with filtering by category and sorting
- 🛒 **Slide-out cart drawer** with quantity controls
- ❤️ **Wishlist** toggle per product
- 🎨 **Color swatch** selector on product cards
- 📱 **Fully responsive** — mobile-first design
- ✨ **Smooth animations** — fade-up, hover effects, cart transitions
- 🖼️ **Next.js Image** optimization

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles & animations
│   ├── layout.tsx        # Root layout with providers
│   └── page.tsx          # Home page
├── components/
│   ├── AnnouncementBar.tsx
│   ├── CartDrawer.tsx    # Slide-out cart
│   ├── Footer.tsx
│   ├── Hero.tsx          # Full-screen hero section
│   ├── Navbar.tsx        # Sticky navigation
│   ├── ProductCard.tsx   # Individual product card
│   └── ProductGrid.tsx   # Filtered & sorted grid
└── lib/
    ├── CartContext.tsx    # Cart state (useReducer)
    └── products.ts       # Product data & types
```
