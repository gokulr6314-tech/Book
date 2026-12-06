# BOOOK — Frontend Architecture

## Directory Structure

```text
src/
├── app/
│   ├── App.tsx                  # Root application shell + global ToastContainer
│   ├── router.tsx               # Centralized route table for all 13 pages
│   └── providers/
│       └── AppProviders.tsx     # Composed React Context providers
├── components/
│   ├── books/                   # BookCover, BookCard, BookGrid, BookRating, BookStatusSelector, BookDetailsHeader
│   ├── common/                  # Button, Input, Textarea, Modal, Dropdown, Toast, LoadingSkeleton, EmptyState, ErrorState, ConfirmationDialog
│   ├── layout/                  # AppShell, PageHeader
│   ├── library/                 # LibraryTabs, CollectionCard, ReadingStatusBadge
│   ├── navigation/              # BrandLogo, Sidebar, BottomNavigation, Header, SearchBar
│   ├── posts/                   # PostCard, LikeButton, CommentSection
│   └── users/                   # UserAvatar, UserCard, FollowButton
├── constants/
│   └── index.ts                 # Routes, literary genres, reading status labels
├── features/                    # Feature-isolated page modules
│   ├── activity/
│   ├── auth/
│   ├── books/
│   ├── explore/
│   ├── home/
│   ├── landing/
│   ├── library/
│   ├── onboarding/
│   ├── posts/
│   ├── profile/
│   ├── search/
│   └── settings/
├── hooks/
│   ├── useDebounce.ts
│   └── useDocumentTitle.ts
├── services/
│   ├── api/
│   │   └── apiClient.ts         # Production HTTP client boundary
│   └── mock/
│       ├── mockData.ts          # Curated catalog, readers, posts, reviews, notifications
│       └── mockService.ts       # Pure search, similarity, and formatting helpers
├── store/
│   └── BoookContext.tsx         # Centralized interactive state store
├── styles/
│   ├── design-tokens.css        # CSS custom properties
│   └── globals.css              # Tailwind v4 setup + editorial base styles
├── types/
│   └── models.ts                # Core TypeScript domain models
└── utils/
    ├── artwork.ts               # Bespoke SVG cover, book-page post, and avatar generators
    └── formatters.ts            # Date/number formatters and validators
```

## Architecture Principles

1. **Feature-Based Isolation**: Pages live inside `src/features/<domain>/`, while shared primitives live in `src/components/<domain>/`.
2. **Typed Domain Models**: `User`, `Book`, `LibraryEntry`, `Review`, `Post`, `Comment`, `Follow`, `Collection`, and `Notification` are defined in `src/types/models.ts`.
3. **Centralized State & Mock Boundary**: `BoookContext` drives interactive state transitions (library status updates, ratings, reviews, custom collections, likes, comments, follows, post publishing, blocking, and notifications) initialized from `src/services/mock/mockService.ts`, keeping `src/services/api/apiClient.ts` completely clean for backend integration.
4. **Responsive Shell**: Desktop renders a fixed `248px` editorial `Sidebar` + sticky `Header` with `SearchBar`; mobile (`< 768px`) switches to a compact header and a fixed 5-tab `BottomNavigation`.
5. **Resilient Media**: `BookCover` and `UserAvatar` use bespoke editorial SVG artwork data URIs with automatic `onError` fallbacks so zero broken images occur offline or under rate limits.
