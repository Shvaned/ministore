# DentalKart Mini Storefront

A modern dental supplies storefront built with Next.js, Prisma, PostgreSQL, and Tailwind CSS. Browse professional dental products, filter by category and price, add items to a persistent shopping cart, and place stock-safe orders.

## Stack

- **Next.js** (App Router)
- **TypeScript** (strict)
- **Prisma** (PostgreSQL via Neon)
- **Tailwind CSS**
- **Zod** (validation)
- **Sonner** (toast notifications)
- **Lucide React** (icons)

## Setup

```bash
npm install
npx prisma generate
npm run db:push
npm run db:seed
npm run dev
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@host:5432/database
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Features

- Product catalog with responsive grid
- Client-side search and filtering (category, price range, stock)
- Persistent shopping cart (localStorage)
- Stock-aware quantity controls
- Stock-safe checkout with server-side validation
- Order creation with Prisma transactions
- Automatic inventory updates

## Architecture

### Data Layer

Prisma ORM connects to a Neon PostgreSQL database. Products, Orders, and OrderItems are modeled with proper relations and decimal precision for monetary values.

### Cart

The cart is managed entirely on the client using a custom `useCart` hook. State is shared across components via a module-level observer pattern and persisted to localStorage. Only `productId` and `quantity` are stored — product data always comes from the server.

### Checkout

Checkout executes inside a single Prisma `$transaction`:

1. Validate request payload with Zod
2. Fetch current products from the database
3. Validate stock for every item
4. Create the Order and OrderItems (using database prices)
5. Decrement inventory for each product

If any item fails stock validation, the entire transaction is rolled back and a detailed 409 response is returned. This guarantees overselling is impossible.

## Deployment

Deploy to Vercel with a Neon PostgreSQL connection:

1. Push your repo to GitHub
2. Import the project in Vercel
3. Add the `DATABASE_URL` environment variable
4. Deploy
