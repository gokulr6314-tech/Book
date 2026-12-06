# BOOOK — Design System

All design tokens are centralized in `src/styles/design-tokens.css` and mapped into Tailwind CSS v4 via `@theme` inside `src/styles/globals.css`.

## Color Palette

| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-bg-primary` | `#FAF8F3` | Warm ivory page canvas |
| `--color-bg-secondary` | `#F1EDE4` | Soft cream panels and secondary surfaces |
| `--color-bg-elevated` | `#FFFFFF` | Card, modal, and dropdown surfaces |
| `--color-text-primary` | `#252525` | Deep charcoal primary ink |
| `--color-text-secondary` | `#85817B` | Muted grey metadata and captions |
| `--color-accent` | `#804B50` | Muted burgundy primary accent |
| `--color-accent-hover` | `#6C3D42` | Hover state for primary actions |
| `--color-accent-soft` | `#F3E9EA` | Active navigation and pill highlights |
| `--color-border` | `#E8E3DA` | Warm grey structural borders |
| `--color-rating` | `#B88635` | Warm gold star ratings |

## Typography

- **Editorial Serif (`--font-serif`)**: `'Cormorant Garamond', Georgia, 'Times New Roman', serif` — used for headings (`h1`–`h3`), book titles, and literary quotes.
- **UI Sans (`--font-sans`)**: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` — used for navigation, body copy, forms, and metadata.
- **Monospace (`--font-mono`)**: `'JetBrains Mono', ui-monospace, monospace` — used for ISBNs and tabular identifiers.

### Type Scale

- `--text-xs`: `0.75rem` (12px)
- `--text-sm`: `0.875rem` (14px)
- `--text-base`: `1rem` (16px)
- `--text-lg`: `1.125rem` (18px)
- `--text-xl`: `1.25rem` (20px)
- `--text-2xl`: `1.5rem` (24px)
- `--text-3xl`: `1.875rem` (30px)
- `--text-4xl`: `2.375rem` (38px)
- `--text-5xl`: `3.25rem` (52px)

## Spacing, Radii & Elevation

- **Spacing**: 4px base scale (`--space-1` = `0.25rem` up to `--space-20` = `5rem`).
- **Border Radii**: Sharp book-like corners (`--radius-xs: 4px`, `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 14px`, `--radius-xl: 20px`).
- **Shadows**: Soft warm paper shadows (`--shadow-xs` to `--shadow-lg`) plus `--shadow-book` for physical cover depth.
- **Responsive Breakpoints**: Standard mobile-first breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`).
