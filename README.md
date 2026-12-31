# Voyage Club

A luxury travel and private residence membership web application for browsing global destinations, booking curated apartments, managing memberships, and tracking stays.

---

## Features

- **Membership Plans (`/membership`):** Explore annual residence membership tiers (4★ / 5★ / 7★ apartment access, annual points, and stay durations).
- **Global Destinations (`/countries`, `/countries/:countryId`):** Browse curated countries and cities across the UAE, USA, UK, France, Japan, and more.
- **Luxury Apartments (`/apartments`):** Filter and view residences across luxury tiers.
- **Booking & Payments (`/booking`, `/payment`):** Select stays, manage dates, and complete membership or booking payments.
- **Authentication & Member Dashboard (`/login`, `/register`, `/dashboard`):** User registration, login, and personal stay/points management.
- **Admin Panel (`/admin`):** Manage listings, memberships, and bookings.

---

## Tech Stack

- **Framework:** React 18, TypeScript, Vite
- **UI & Styling:** Tailwind CSS, shadcn/ui (Radix UI primitives), Lucide React
- **Routing & State:** React Router DOM, TanStack React Query
- **Forms & Validation:** React Hook Form, Zod
- **Charts & Testing:** Recharts, Vitest, Testing Library

---

## Project Structure

```text
voyage-club/
├── public/
├── src/
│   ├── assets/          # Apartment & hero imagery
│   ├── components/      # Navbar, Footer, and shadcn/ui components
│   ├── contexts/        # AuthContext
│   ├── data/            # Membership plans, countries, cities, and listings (siteData.ts)
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utilities
│   ├── pages/           # Index, Membership, Countries, Cities, Apartments, Booking, Payment, Dashboard, Admin, Login, Register
│   └── test/            # Vitest setup and tests
├── index.html
├── package.json
├── tailwind.config.ts
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm (or Bun)

### Installation & Local Development

```sh
# 1. Clone the repository
git clone https://github.com/Sarthak2121006/voyage-club.git
cd voyage-club

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint
- `npm run test` — Run the Vitest test suite
