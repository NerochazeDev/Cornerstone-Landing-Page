# Replit Agent Configuration

## Overview

This is a landing page website for **Cornerstone Electrical Co.**, a professional electrical services company. It's a full-stack application with a React frontend (single-page landing page) and an Express backend. The site showcases electrical services (wiring, solar, security lighting, etc.), displays customer reviews, includes an instant quote estimator, and has a contact form that submits service requests to a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite (output to `dist/public`)
- **Routing:** Wouter (lightweight SPA router) — currently just `/` (Home) and a 404 page
- **Styling:** Tailwind CSS with CSS variables for theming (industrial color palette with Electric Blue primary and Safety Orange secondary)
- **UI Components:** shadcn/ui (New York style) built on Radix UI primitives, located in `client/src/components/ui/`
- **Animations:** Framer Motion for scroll animations and transitions
- **Fonts:** Manrope (body) and Oswald (headings) via Google Fonts
- **State Management:** TanStack React Query for server state; react-hook-form with Zod validation for forms
- **Path Aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Framework:** Express 5 running on Node.js
- **Language:** TypeScript, executed via `tsx` in development
- **Build:** esbuild bundles server to `dist/index.cjs` for production
- **API:** Single REST endpoint `POST /api/contact` for contact form submissions
- **Dev Server:** Vite dev server is integrated as middleware in development (HMR via `server/vite.ts`); static files served in production (via `server/static.ts`)

### Shared Code (`shared/`)
- **Schema:** `shared/schema.ts` — Drizzle ORM table definitions and Zod validation schemas (generated via `drizzle-zod`)
- **Routes:** `shared/routes.ts` — Type-safe API route definitions with Zod input/output schemas, shared between client and server

### Database
- **Database:** PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM:** Drizzle ORM with `node-postgres` driver
- **Schema Management:** `drizzle-kit push` for schema migrations (`npm run db:push`)
- **Tables:**
  - `contact_requests` — stores contact form submissions (id, name, phone, email, serviceRequested, message, createdAt)

### Storage Pattern
- `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation
- This abstraction allows swapping storage backends if needed

### Key Scripts
- `npm run dev` — Start development server with Vite HMR
- `npm run build` — Build both client (Vite) and server (esbuild)
- `npm start` — Run production build
- `npm run db:push` — Push schema changes to database

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection via `DATABASE_URL` environment variable. Uses `pg` (node-postgres) pool.

### Frontend Libraries
- **@tanstack/react-query** — Server state management and data fetching
- **framer-motion** — Animation library for scroll-triggered animations
- **react-hook-form** + **@hookform/resolvers** — Form handling with Zod validation
- **wouter** — Lightweight client-side routing
- **embla-carousel-react** — Carousel/slider component
- **recharts** — Charting library (available via shadcn chart component)
- **vaul** — Drawer component
- **cmdk** — Command menu component
- **react-day-picker** + **date-fns** — Date picker and date utilities
- **lucide-react** — Icon library

### UI Framework
- **shadcn/ui** — Component library built on Radix UI primitives with Tailwind CSS
- Full set of Radix UI primitives installed (dialog, popover, select, tabs, tooltip, etc.)

### Build Tools
- **Vite** — Frontend bundler with React plugin
- **esbuild** — Server bundler for production
- **tsx** — TypeScript execution for development
- **drizzle-kit** — Database schema management tool

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal** — Runtime error overlay in development
- **@replit/vite-plugin-cartographer** — Dev tooling (dev only)
- **@replit/vite-plugin-dev-banner** — Dev banner (dev only)