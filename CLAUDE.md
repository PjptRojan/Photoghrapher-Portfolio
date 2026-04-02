# Photographer Portfolio Developer Guide

## Commands
- **Dev Server:** `npm run dev` (must be run from inside the `photographer-portfolio` directory)
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Database Push:** `npx prisma db push`
- **Prisma Studio:** `npx prisma studio`

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4, Framer Motion
- **Database:** PostgreSQL + Prisma ORM
- **Authentication:** NextAuth.js v4 (Google OAuth)
- **Integrations:** Resend (Emails), Google Drive API (Photo Storage)
- **PWA:** `@ducanh2912/next-pwa`

## Project Structure
- `src/app/` - Next.js App Router pages, layout, and API route handlers
- `src/components/` - Reusable React components (UI elements, layout parts, gallery logic)
- `src/lib/` - Utility functions, Prisma client setup, Drive/Email connections, and mock data
- `prisma/` - Prisma schema definitions
- `public/` - Static assets and PWA manifest

## Style & Architecture Guidelines
- **Components:** Use React functional components. Favor Server Components where possible, and use `"use client"` directive only when hooks or interactivity (like Framer Motion) are needed.
- **Styling:** Use Tailwind CSS. Stick to the predefined custom theme scope (`bg-dark`, `text-gold`, `text-muted`, etc.) found in `src/app/globals.css` rather than hardcoding hex values. Ensure designs remain cinematic and dark.
- **Typography:** Headings should lean on `font-heading` (Playfair Display) while body uses `font-body` (Inter).
- **Animations:** Default strictly to `framer-motion` over raw CSS transitions for page entry and heavy scroll interactions.  
- **Icons:** Standard icons are handled via `lucide-react`. *Note: Lucide no longer includes brand/social logos (Facebook, Instagram, Twitter). Those must be included as inline SVGs.*
- **Error Handling:** Use `react-hot-toast` to relay system and form statuses to the user. API routes should consistently return standard JSON (e.g., `{ error: "msg" }`) accompanied by exact HTTP status codes (201, 400, 500).

## Environment Notes
When deploying or cloning to a new environment, remember to copy `.env.example` to `.env` and fill out critical fields like:
- `DATABASE_URL`
- `NEXTAUTH_SECRET` & `GOOGLE_*` keys
- `RESEND_API_KEY`
- `ADMIN_EMAIL`
- Google Drive Service Account Credentials
