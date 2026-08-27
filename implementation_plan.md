# Advertisement Border Club (ABC) Website Implementation Plan

This document outlines the architecture, database schema, Next.js structure, and visual design strategy for the ABC website.

## User Review Required

> [!IMPORTANT]
> **Authentication Approach**: I plan to use a custom JWT-based authentication system for the Admin Dashboard utilizing HTTP-only cookies. This is lightweight and avoids complex third-party setups while keeping the admin area fully secure. Please confirm this is acceptable.
> 
> **CSS & Styling**: As per the guidelines, I will use **Vanilla CSS** with a robust custom variables (design tokens) system to achieve a premium, glassmorphism-inspired "White & Blue" corporate theme, avoiding Tailwind CSS.
>
> **Database Credentials**: For the local development, I'll need your local MySQL root/user password. I will set this up via an `.env` file once we begin.

## Open Questions

> [!WARNING]
> 1. Do you already have a MySQL database named `abc_db` created locally, or should I write a script to initialize the database and tables?
> 2. For image uploads (Members, Gallery, Events), do you want to store the actual files in the local `public/uploads` directory, or just store image URLs in the database?

## Proposed Architecture

- **Frontend**: Next.js 14+ (App Router), React, TypeScript.
- **Styling**: Vanilla CSS (CSS Modules) with Global CSS Variables for the design system.
- **Animations**: Framer Motion for smooth scroll, page transitions, and card hover effects.
- **Backend (API)**: Next.js API Routes (Route Handlers) to communicate with MySQL.
- **Database**: MySQL, utilizing the `mysql2` package for queries.
- **Authentication**: JWT via `jose` library, stored in secure HTTP-only cookies.

## Proposed Changes

---

### Database Schema (MySQL)

We will create a database named `abc_db` with the following tables:

#### `admins`
- `id` (INT, PK, Auto Increment)
- `username` (VARCHAR(255), Unique)
- `password_hash` (VARCHAR(255))
- `created_at` (TIMESTAMP)

#### `club_members`
- `id` (INT, PK, Auto Increment)
- `name` (VARCHAR(255))
- `designation` (VARCHAR(255))
- `company_name` (VARCHAR(255))
- `category` (VARCHAR(255))
- `photo_url` (VARCHAR(255))
- `dob` (DATE) - *Used for the Birthdays section and Pre-loader*
- `contact_info` (TEXT)
- `created_at` (TIMESTAMP)

#### `company_members`
- `id` (INT, PK, Auto Increment)
- `name` (VARCHAR(255))
- `logo_url` (VARCHAR(255))
- `industry` (VARCHAR(255))
- `description` (TEXT)
- `location` (VARCHAR(255))
- `website` (VARCHAR(255))
- `created_at` (TIMESTAMP)

#### `events`
- `id` (INT, PK, Auto Increment)
- `title` (VARCHAR(255))
- `image_url` (VARCHAR(255))
- `event_date` (DATE)
- `event_time` (VARCHAR(50))
- `location` (VARCHAR(255))
- `description` (TEXT)
- `created_at` (TIMESTAMP)

#### `gallery`
- `id` (INT, PK, Auto Increment)
- `title` (VARCHAR(255))
- `image_url` (VARCHAR(255))
- `created_at` (TIMESTAMP)

#### `messages` (Contact Form Submissions)
- `id` (INT, PK, Auto Increment)
- `name` (VARCHAR(255))
- `email` (VARCHAR(255))
- `phone` (VARCHAR(50))
- `message` (TEXT)
- `created_at` (TIMESTAMP)

---

### Next.js Project Structure

#### [NEW] `src/app`
- `(public)/` (Public facing website)
  - `page.tsx` (Home: Pre-loader, Hero, About, Members, Birthdays, Events, Gallery, CTA)
  - `about/page.tsx`
  - `club-members/page.tsx`
  - `company-members/page.tsx`
  - `events/page.tsx`
  - `gallery/page.tsx`
  - `contact/page.tsx`
- `(admin)/`
  - `admin/login/page.tsx`
  - `admin/dashboard/page.tsx`
  - `admin/dashboard/club-members/page.tsx`
  - `admin/dashboard/company-members/page.tsx`
  - `admin/dashboard/events/page.tsx`
  - `admin/dashboard/gallery/page.tsx`
- `api/` (Next.js Route Handlers for CRUD operations)

#### [NEW] `src/components`
- `Preloader.tsx` (Animated birthday intro)
- `Header.tsx` / `Footer.tsx`
- `HeroBanner.tsx`
- `AnimatedCounter.tsx`
- `MemberCard.tsx` / `CompanyCard.tsx`
- `EventCard.tsx`
- `GalleryGrid.tsx`
- Admin components (`AdminSidebar.tsx`, `DataTable.tsx`, `Modal.tsx`)

#### [NEW] `src/lib`
- `db.ts` (MySQL connection pool setup)
- `auth.ts` (JWT generation and verification logic)
- `queries.ts` (Reusable SQL queries)

#### [NEW] `src/styles`
- `globals.css` (CSS variables for colors: White, Blue, Light Blue, fonts, and reset)
- Component specific `.module.css` files.

---

## Design System

- **Primary Colors**: Deep Corporate Blue (`#0F4C81`), Bright Blue (`#007BFF`), Light Blue/Ice (`#E6F0FA`).
- **Backgrounds**: predominantly white (`#FFFFFF`) with subtle light blue gradients and glassmorphism elements (`rgba(255, 255, 255, 0.7)` with `backdrop-filter: blur(10px)`).
- **Typography**: `Inter` or `Outfit` for a very clean, professional, and readable look.
- **Animations**: Subtle fade-ins (`opacity: 0` to `1`), slide-ups (`translateY(20px)` to `0`), hover scales (`scale(1.02)`), and smooth page transitions.

## Verification Plan

### Automated Tests
- TypeScript compilation check (`tsc --noEmit`)
- Next.js build verification (`npm run build`)

### Manual Verification
- Verify the MySQL database connects successfully via API routes.
- Confirm the admin login secures the dashboard correctly using the `admin/admin123` credentials (hashed).
- Check the pre-loader animation and birthday data fetching.
- Test responsive design across simulated mobile, tablet, and desktop views.
- Test all CRUD operations within the admin dashboard.
