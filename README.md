# RanTech Solutions

A React + TypeScript e-commerce frontend built for Mini Project 2 (AIM-FSDAI).

## Product

RanTech Solutions is an online store for **gadgets and accessories**: keyboards, mice, headsets and earbuds, chargers and cables, storage drives, and desk accessories. This is a different category from my capstone, which is a document management and approval system, not an e-commerce product.

## Tech Stack

- React + TypeScript (strict mode, no `any`)
- Zustand (cart state, saved to localStorage)
- shadcn/ui (Radix + Tailwind CSS v4)
- React Router (page navigation)
- TanStack Query (product data fetching with loading and error states)
- Vite (dev server and build)

## Pages

- **Product Listing** (`/`): a grid of all products with search, category filter and sorting. Each card shows the image, tag, category, rating and price, with an Add to Cart button.
- **Product Detail** (`/products/:id`): the full product view with image, description, price and savings, stock, a quantity picker, Add to Cart, and a specifications table.
- **Cart** (`/cart`): every item in the cart with quantity controls, a remove button, line totals, an order summary with the total, and a Clear Cart button.

## Setup

Run these two commands in your project root:

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually http://localhost:5173).

Other scripts:

```bash
npm run build
npm run lint
npm run preview
```

## Screenshots

### Product Listing

![Product Listing](screenshots/product-listing.png)

### Product Detail

![Product Detail](screenshots/product-detail.png)

### Cart

![Cart](screenshots/cart.png)

## Live Demo (stretch goal)

[https://rantechsolutions.vercel.app/](https://rantechsolutions.vercel.app/)