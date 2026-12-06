# BOOOK — API Integration Plan

## Boundary Separation

- **Mock Data & Helpers (`src/services/mock/`)**: Provides initial in-memory seed data (`mockData.ts`) and client-side search/similarity helpers (`mockService.ts`) so the frontend foundation runs interactively without a backend.
- **Production Client (`src/services/api/apiClient.ts`)**: Exposes `BoookApiClient` with typed `ApiError` handling, bearer token injection, and JSON/FormData support configured via `VITE_API_BASE_URL`.

## Planned REST / API Endpoints

### Authentication & Onboarding
- `POST /api/v1/auth/login` — Email/password session exchange
- `POST /api/v1/auth/google` — OAuth token verification
- `POST /api/v1/auth/register` — Account creation
- `POST /api/v1/auth/forgot-password` — Password reset email dispatch
- `PUT /api/v1/users/me/onboarding` — Persist genres, bio, avatar, and 2 featured books

### Books & Reviews (Central Identity)
- `GET /api/v1/books?q=&genre=&minRating=&sort=` — Search & filter canonical books
- `GET /api/v1/books/:id` — Canonical book details, ratings summary, and similar books
- `POST /api/v1/books/:id/rate` — Submit or update user rating
- `GET /api/v1/books/:id/reviews` & `POST /api/v1/books/:id/reviews` — Community reviews

### Personal Library & Collections
- `GET /api/v1/library` — User's library entries (`want_to_read`, `currently_reading`, `read`, `favourites`)
- `PUT /api/v1/library/:bookId` — Upsert reading status, progress pages, or favourite flag
- `DELETE /api/v1/library/:bookId` — Remove book from library
- `GET /api/v1/collections`, `POST /api/v1/collections`, `PATCH /api/v1/collections/:id` — Custom shelves

### Social Feed, Posts & Activity
- `GET /api/v1/feed?mode=following|all` — Paginated reading posts
- `POST /api/v1/posts` — Multipart upload (image + `bookId`, `caption`, `pageNumber`)
- `POST /api/v1/posts/:id/like` & `POST /api/v1/posts/:id/comments` — Post interactions
- `POST /api/v1/users/:id/follow` & `DELETE /api/v1/users/:id/follow` — Social graph
- `GET /api/v1/notifications` & `PATCH /api/v1/notifications/read-all` — Activity feed

## Migration Path

Replace the initial state hydration and action callbacks inside `src/store/BoookContext.tsx` with async calls to typed service modules backed by `productionApiClient.request(...)` (or React Query hooks wrapping those service functions) without changing any page or UI component contracts.
