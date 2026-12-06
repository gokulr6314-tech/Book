# BOOOK — Frontend Foundation

BOOOK is a social book discovery and personal library platform combining:
- **Canonical Book Identity** (IMDb-inspired central book pages with ratings, publication metadata, reviews, and related page posts).
- **Personal Libraries & Curated Collections** (Letterboxd-inspired reading statuses, star ratings, favourites, progress tracking, and custom shelves).
- **Social Reading Feed** (Instagram-inspired book page photography, margin notes, comments, likes, and reader profiles).

## Technology Stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 6** (`@tailwindcss/vite`, path alias `@/*` -> `src/*`)
- **Tailwind CSS v4** paired with centralized CSS custom properties in `src/styles/design-tokens.css`
- **React Router v7** for centralized routing
- **Lucide React** for crisp editorial iconography
- **Framer Motion** for subtle modal, toast, onboarding, and interaction transitions

## Quick Start

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript compilation check
npm run build       # Production Vite bundle + asset verification
npm run preview     # Preview production build locally
```

## Implemented Pages (All 13)

| Page | Route | Module |
| :--- | :--- | :--- |
| Landing Page | `/` | `src/features/landing/LandingPage.tsx` |
| Login | `/login` | `src/features/auth/LoginPage.tsx` |
| Registration | `/register` | `src/features/auth/RegisterPage.tsx` |
| 7-Step Onboarding | `/onboarding` | `src/features/onboarding/OnboardingPage.tsx` |
| Home Feed | `/home` | `src/features/home/HomePage.tsx` |
| Explore | `/explore` | `src/features/explore/ExplorePage.tsx` |
| Search | `/search` | `src/features/search/SearchPage.tsx` |
| Book Details | `/books/:id` | `src/features/books/BookDetailsPage.tsx` |
| My Library | `/library` | `src/features/library/MyLibraryPage.tsx` |
| Create Post | `/create` | `src/features/posts/CreatePostPage.tsx` |
| User Profile (Personal & Public) | `/profile`, `/profile/:username` | `src/features/profile/ProfilePage.tsx` |
| Activity | `/activity` | `src/features/activity/ActivityPage.tsx` |
| Settings | `/settings` | `src/features/settings/SettingsPage.tsx` |

## Documentation Index

- [FRONTEND_ARCHITECTURE.md](./FRONTEND_ARCHITECTURE.md) — Folder layout, state management, routing, and data models
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Color palette, typography scale, spacing, radii, and tokens
- [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) — Reusable UI component catalog and props
- [API_INTEGRATION_PLAN.md](./API_INTEGRATION_PLAN.md) — Separation of mock services from production API endpoints
