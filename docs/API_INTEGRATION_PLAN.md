# BOOOK — API & Backend Integration Plan

## Target Backend Stack

The frontend is structured to connect cleanly to a production backend powered by:

- **Runtime & Framework**: Node.js + Express + TypeScript
- **Database & ODM**: MongoDB + Mongoose
- **Authentication**: JWT Bearer Authentication (`Authorization: Bearer <token>`)
- **Media Storage**: Cloudinary (user avatars and uploaded book-page post photography)

## Boundary Separation

- **Mock Data & Helpers (`frontend/src/services/mock/`)**: Provides initial in-memory seed data (`mockData.ts`) and client-side search/similarity helpers (`mockService.ts`) when `VITE_DATA_SOURCE=mock`.
- **Production Client (`frontend/src/services/api/`)**:
  - `apiClient.ts`: Exposes `BoookApiClient`, `ApiError`, and `jwtTokenStorage`, automatically injecting the `Authorization: Bearer <token>` header and clearing expired sessions on `401 Unauthorized`.
  - `contracts.ts`: Defines typed endpoint constants (`API_ENDPOINTS`), Mongoose-friendly `PaginatedResponse<T>`, `CloudinarySignatureResponse`, and typed request helpers (`apiServiceContracts`).
- **Environment Config (`frontend/.env.example`)**: Documents `VITE_API_BASE_URL`, `VITE_DATA_SOURCE`, `VITE_CLOUDINARY_CLOUD_NAME`, and `VITE_CLOUDINARY_UPLOAD_PRESET` without hardcoding credentials.

## Mongoose Model Alignment

Frontend domain interfaces in `frontend/src/types/models.ts` map directly to Mongoose collections (assuming Mongoose `toJSON` virtuals normalize `_id` -> `id`):

- `User` (`users` collection: profile, `favouriteGenres`, `featuredBookIds` [max 2], `privacy`, `blockedUserIds`)
- `Book` (`books` collection: central canonical book identity, `isbn`, `averageRating`, `ratingCount`, `readersCount`)
- `LibraryEntry` (`libraryentries` collection: compound index on `{ userId, bookId }`, `status`, `rating`, `isFavourite`, `progressPages`)
- `Review` (`reviews` collection: `{ bookId, userId }`, `rating`, `containsSpoilers`, `likesCount`)
- `Post` (`posts` collection: `{ userId, bookId }`, Cloudinary `imageUrl`, `caption`, `pageNumber`, `likesCount`)
- `Comment` (`comments` collection: `{ postId, userId }`, `body`)
- `Follow` (`follows` collection: compound unique index `{ followerId, followingId }`)
- `Collection` (`collections` collection: `{ userId }`, `bookIds[]`, `isPublic`)
- `Notification` (`notifications` collection: `{ targetUserId, actorId, type, isRead }`)

## Planned Express REST Endpoints

### Authentication & Onboarding (JWT)
- `POST /api/v1/auth/login` — Verify credentials and return `{ token, user }`
- `POST /api/v1/auth/google` — Verify Google ID token and issue JWT
- `POST /api/v1/auth/register` — Create `User` document (bcrypt password hash) and return `{ token, user }`
- `GET /api/v1/auth/me` — Resolve current authenticated user from JWT
- `POST /api/v1/auth/forgot-password` — Dispatch password recovery email
- `PUT /api/v1/users/me/onboarding` — Save genres, bio, Cloudinary avatar URL, and 2 featured books

### Books & Reviews (Central Book Identity)
- `GET /api/v1/books?q=&genre=&minRating=&page=` — Search & filter canonical books
- `GET /api/v1/books/:id` — Canonical book details, aggregate ratings, and similar editions
- `POST /api/v1/books/:id/rate` — Upsert rating and recalculate book average
- `GET /api/v1/books/:id/reviews` & `POST /api/v1/books/:id/reviews` — Community reviews

### Personal Library & Collections
- `GET /api/v1/library` — Authenticated user's library entries
- `PUT /api/v1/library/:bookId` — Upsert status (`want_to_read`, `currently_reading`, `read`), progress, or favourite
- `DELETE /api/v1/library/:bookId` — Remove book from library
- `GET /api/v1/collections`, `POST /api/v1/collections`, `PATCH /api/v1/collections/:id`, `DELETE /api/v1/collections/:id`

### Social Feed, Posts, Activity & Cloudinary Media
- `GET /api/v1/media/cloudinary-signature?folder=avatars|posts` — Generate signed Cloudinary upload parameters on the Express server
- Direct browser upload to Cloudinary returns `secure_url`, which is then stored in MongoDB via `POST /api/v1/posts` or `PATCH /api/v1/users/me`
- `GET /api/v1/posts/feed?mode=following|all` — Paginated reading posts
- `POST /api/v1/posts/:id/like` & `POST /api/v1/posts/:id/comments` — Post interactions
- `POST /api/v1/users/:id/follow` & `DELETE /api/v1/users/:id/follow` — Social graph updates
- `GET /api/v1/notifications` & `PATCH /api/v1/notifications/read-all` — Activity feed

## Migration Path

1. Set `VITE_DATA_SOURCE=api` and `VITE_API_BASE_URL` in `frontend/.env.local`.
2. Replace initial state hydration and mutations inside `frontend/src/store/BoookContext.tsx` with async calls to `apiServiceContracts` (or React Query hooks).
3. Keep all page and UI component props unchanged.
