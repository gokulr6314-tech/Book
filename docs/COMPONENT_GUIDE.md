# BOOOK — Component Guide

## Common Primitives (`src/components/common/`)

- **`Button`**: Supports `primary`, `secondary`, `outline`, `ghost`, `danger` variants, `sm | md | lg` sizes, `isLoading`, `leftIcon`, `rightIcon`, and `fullWidth`.
- **`Input` & `Textarea`**: Accessible labeled fields with inline validation `error`, `hint`, and optional icon slots.
- **`Modal`**: Animated accessible dialog (`Esc` and backdrop dismissal) with `sm | md | lg` widths.
- **`Dropdown`**: Keyboard-friendly popover menu supporting custom triggers, icons, descriptions, and right/left alignment.
- **`ToastContainer`**: Global notification stack driven by `showToast()` in `BoookContext`.
- **`LoadingSkeleton` & `BookCardSkeleton`**: Pulse placeholders matching editorial aspect ratios.
- **`EmptyState`, `ErrorState`, `ConfirmationDialog`**: Standardized empty, error recovery, and destructive confirmation views.

## Book Components (`src/components/books/`)

- **`BookCover`**: Renders `2:3` aspect ratio cover art with spine shadow and automatic SVG fallback.
- **`BookRating`**: Displays community rating + count or acts as an interactive hover/click star selector (`interactive` prop).
- **`BookStatusSelector`**: Dropdown control switching between `Want to Read`, `Currently Reading`, `Read`, or removing from library.
- **`BookCard` & `BookGrid`**: Vertical and horizontal book cards arranged in responsive 2–5 column grids.
- **`BookDetailsHeader`**: Canonical book detail hero with genre pills, community vs. user rating, description, and action toolbar.

## Social & Library Components (`src/components/posts/`, `users/`, `library/`)

- **`PostCard`**: Displays reader attribution, optional page number, book-page photograph, linked book strip, `LikeButton`, save toggle, and expandable `CommentSection`.
- **`UserAvatar`, `UserCard`, `FollowButton`**: Reader identity cards with automatic monogram fallback and optimistic follow state.
- **`LibraryTabs`, `CollectionCard`, `ReadingStatusBadge`**: Tabbed shelf navigation and fanned-cover collection previews.

## Layout & Navigation (`src/components/layout/`, `navigation/`)

- **`AppShell`**: Composes `Sidebar` (desktop), `Header` (sticky top bar with `SearchBar`), main container, and `BottomNavigation` (mobile).
- **`PageHeader`**: Standardized page heading with eyebrow label, editorial serif title, description, and action slot.
