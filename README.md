# MIRAGE, Virtual Luxury Shopping

A luxury e-commerce experience where every price is real and every purchase is imaginary. Browse the world's most expensive things (yachts, private aircraft, property, cars, jewelry, watches, fashion), fill an unlimited cart, check out with zero payment details, watch a simulated delivery advance live, and share a spending report of money that never existed.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Motion (`motion/react`) for animation
- Zustand with `persist` middleware (all data lives in `localStorage`, no backend)
- Phosphor icons, `html-to-image` for the downloadable share card

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How it works

- **Catalog**: 35 static, typed products in `src/data/products.ts` with AI-generated editorial photography in `public/products/`. Prices range from $58,000 to $480,000,000.
- **Cart and orders**: persisted in `localStorage` via the Zustand store in `src/lib/store.ts`. Checkout requires no payment details; confirming creates an order instantly.
- **Delivery tracking**: statuses derive purely from the order timestamp (`src/lib/tracking.ts`): Confirmed, then Preparing after 1 minute, Shipped after 5, Delivered after 15. Timelines advance live with no server.
- **Currency**: USD, EUR, GBP, JPY, CNY with fixed rates in `src/lib/currency.ts`, selectable on the Profile page.
- **Spending report**: lifetime and period totals, spend by department, and a share card that downloads as a PNG or copies a link that encodes the summary in URL params (`/share`).

Nothing ships. Nothing is charged. Nothing is owed.
