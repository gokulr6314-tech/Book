import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Feather,
  Heart,
  Library,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { BrandLogo } from '@/components/navigation/BrandLogo';
import { Button } from '@/components/common/Button';
import { BookCover } from '@/components/books/BookCover';
import { BookRating } from '@/components/books/BookRating';
import { UserAvatar } from '@/components/users/UserAvatar';

export const LandingPage: React.FC = () => {
  useDocumentTitle('BOOOK — Social Book Discovery & Personal Libraries');
  const { books, posts, users } = useBoook();

  const showcaseBooks = books.slice(0, 5);
  const featuredPost = posts[0];
  const featuredAuthor = users.find((u) => u.id === featuredPost?.userId);
  const featuredBook = books.find((b) => b.id === featuredPost?.bookId);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      {/* Editorial Top Nav */}
      <header className="sticky top-0 z-30 bg-[var(--color-bg-primary)]/90 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <BrandLogo to={ROUTES.LANDING} />
          <nav className="hidden md:flex items-center gap-7 text-sm text-[var(--color-text-secondary)]">
            <a href="#discovery" className="hover:text-[var(--color-text-primary)] transition-colors">
              Discovery
            </a>
            <a href="#library" className="hover:text-[var(--color-text-primary)] transition-colors">
              Personal Library
            </a>
            <a href="#social" className="hover:text-[var(--color-text-primary)] transition-colors">
              Social Reading
            </a>
            <a href="#features" className="hover:text-[var(--color-text-primary)] transition-colors">
              Features
            </a>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link to={ROUTES.LOGIN}>
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to={ROUTES.REGISTER}>
              <Button variant="primary" size="sm">
                Join BOOOK
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)]">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-accent)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>A quiet sanctuary for serious &amp; curious readers</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08]">
                Every book has one central identity.{' '}
                <span className="italic text-[var(--color-accent)]">
                  Every reader has a living library.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
                BOOOK brings together the canonical depth of an encyclopedia, the personal
                craft of a curated bookshelf, and the warmth of sharing underlined pages with
                readers whose taste you trust.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to={ROUTES.HOME}>
                  <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Enter Community Feed
                  </Button>
                </Link>
                <Link to={ROUTES.REGISTER}>
                  <Button variant="outline" size="lg">
                    Create Your Library
                  </Button>
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[var(--color-text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[var(--color-accent)]" /> Canonical book editions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Library className="w-4 h-4 text-[var(--color-accent)]" /> Custom shelves &amp; tracking
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[var(--color-accent)]" /> Page-note social journal
                </span>
              </div>
            </motion.div>

            {/* Hero Book Stack Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="editorial-panel p-6 sm:p-8 relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-secondary)] mb-5">
                  This Week’s Editorial Editions
                </p>
                <div className="grid grid-cols-3 gap-4 items-end">
                  {showcaseBooks.slice(0, 3).map((book, idx) => (
                    <Link
                      key={book.id}
                      to={ROUTES.bookDetails(book.id)}
                      className={`group block ${idx === 1 ? '-translate-y-3' : ''}`}
                    >
                      <BookCover book={book} size="md" className="w-full" interactive />
                      <p className="font-editorial text-sm font-semibold mt-2 truncate group-hover:text-[var(--color-accent)]">
                        {book.title}
                      </p>
                      <p className="text-[11px] text-[var(--color-text-secondary)] truncate">
                        {book.author}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction Pillars */}
      <section className="py-16 sm:py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              The BOOOK Philosophy
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mt-2">
              Three timeless reading rituals, unified in one calm space.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Compass,
                eyebrow: 'Central Book Identity',
                title: 'IMDb-grade canonical pages',
                body: 'Every title holds one authoritative home with publication history, community consensus ratings, nuanced reviews, and every page note linked to it.',
              },
              {
                icon: BookMarked,
                eyebrow: 'Personal Library',
                title: 'Letterboxd-inspired shelving',
                body: 'Track what you want to read, are currently reading, or have finished. Curate bespoke collections and spotlight two signature books on your profile.',
              },
              {
                icon: Feather,
                eyebrow: 'Social Reading',
                title: 'Share pages, not noise',
                body: 'Photograph an underlined paragraph, tag the exact page number and edition, and exchange thoughtful margin commentary with fellow readers.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="editorial-card p-6 sm:p-7">
                  <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-accent-soft)] text-[var(--color-accent)] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
                    {item.eyebrow}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold mt-1">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-2.5 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Book Discovery Showcase */}
      <section id="discovery" className="py-16 sm:py-20 border-b border-[var(--color-border)]">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                Book Discovery Showcase
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
                Trending across independent shelves
              </h2>
            </div>
            <Link to={ROUTES.EXPLORE}>
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Explore Catalog
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {showcaseBooks.map((book) => (
              <Link
                key={book.id}
                to={ROUTES.bookDetails(book.id)}
                className="group block"
              >
                <BookCover book={book} size="md" className="w-full" interactive />
                <h3 className="font-editorial text-lg font-semibold mt-3 group-hover:text-[var(--color-accent)] transition-colors line-clamp-1">
                  {book.title}
                </h3>
                <p className="text-xs text-[var(--color-text-secondary)] mb-1.5">{book.author}</p>
                <BookRating rating={book.averageRating} count={book.ratingCount} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Library Showcase */}
      <section id="library" className="py-16 sm:py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/40">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Personal Library Showcase
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
              Your reading life, cataloged with quiet precision.
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              Organize every volume into Want to Read, Currently Reading, Read, and Favourites—or
              compose thematic shelves like “Labyrinths &amp; Imagined Architecture” to share with
              friends.
            </p>
            <div className="pt-2">
              <Link to={ROUTES.LIBRARY}>
                <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Preview My Library
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="editorial-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                <span className="font-editorial text-xl font-semibold">
                  Labyrinths &amp; Imagined Architecture
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]">
                  4 volumes
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {books.slice(0, 4).map((b) => (
                  <Link key={b.id} to={ROUTES.bookDetails(b.id)} className="group">
                    <BookCover book={b} size="md" className="w-full" interactive />
                    <p className="text-xs font-medium mt-2 truncate group-hover:text-[var(--color-accent)]">
                      {b.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Reading Showcase */}
      <section id="social" className="py-16 sm:py-20 border-b border-[var(--color-border)]">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            {featuredPost && featuredAuthor && featuredBook && (
              <div className="editorial-card overflow-hidden max-w-md mx-auto">
                <div className="px-5 py-3.5 flex items-center gap-3">
                  <UserAvatar name={featuredAuthor.name} src={featuredAuthor.avatarUrl} size="sm" />
                  <div>
                    <p className="text-sm font-semibold">{featuredAuthor.name}</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      Shared p. {featuredPost.pageNumber} of {featuredBook.title}
                    </p>
                  </div>
                </div>
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredBook.title}
                  className="w-full h-64 object-cover border-y border-[var(--color-border)]"
                />
                <div className="p-5">
                  <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
                    {featuredPost.caption}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-[var(--color-text-secondary)]">
                    <span className="inline-flex items-center gap-1 text-[var(--color-accent)] font-medium">
                      <Heart className="w-3.5 h-3.5 fill-current" /> {featuredPost.likesCount} likes
                    </span>
                    <span>{featuredPost.commentsCount} margin notes</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Social Reading Showcase
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
              A social feed built around passages, marginalia, and real reading taste.
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              Follow fellow readers, bookmark passages they loved, and jump straight from a shared
              book page into the book’s canonical community page with one tap.
            </p>
            <div className="pt-2">
              <Link to={ROUTES.CREATE_POST}>
                <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Try Creating a Page Post
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 sm:py-20 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/35">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Crafted for Readers
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
              Everything your reading community deserves
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Star, title: 'Ratings & Nuanced Reviews', desc: 'Spoiler-safe reviews paired with edition notes and community consensus.' },
              { icon: BookMarked, title: 'Custom Collections', desc: 'Build public or private thematic shelves and share them with friends.' },
              { icon: Users, title: 'Reader Profiles', desc: 'Highlight two signature books, reading goals, and your recent reviews.' },
              { icon: Compass, title: 'Multi-Faceted Search', desc: 'Filter effortlessly across books, authors, readers, and literary genres.' },
              { icon: Feather, title: 'Page-First Posting', desc: 'Upload a page photo, link the book, note the page number, and preview live.' },
              { icon: Library, title: 'Editorial Calm', desc: 'Zero algorithmic clutter—warm ivory surfaces and generous typography.' },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="editorial-card p-6">
                  <Icon className="w-5 h-5 text-[var(--color-accent)] mb-3" />
                  <h3 className="font-editorial text-xl font-semibold">{feat.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight">
            Ready to build your digital reading room?
          </h2>
          <p className="text-base text-[var(--color-text-secondary)]">
            Join BOOOK to catalog your shelves, discover unforgettable editions, and connect with
            thoughtful readers worldwide.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link to={ROUTES.REGISTER}>
              <Button size="lg">Get Started — It’s Free</Button>
            </Link>
            <Link to={ROUTES.ONBOARDING}>
              <Button variant="outline" size="lg">
                Preview Onboarding Flow
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60 py-10">
        <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo to={ROUTES.LANDING} size="sm" />
          <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--color-text-secondary)]">
            <Link to={ROUTES.EXPLORE} className="hover:text-[var(--color-text-primary)]">
              Explore
            </Link>
            <Link to={ROUTES.SEARCH} className="hover:text-[var(--color-text-primary)]">
              Search
            </Link>
            <Link to={ROUTES.LOGIN} className="hover:text-[var(--color-text-primary)]">
              Sign In
            </Link>
            <Link to={ROUTES.REGISTER} className="hover:text-[var(--color-text-primary)]">
              Register
            </Link>
          </div>
          <p className="text-xs text-[var(--color-text-tertiary)]">
            © {new Date().getFullYear()} BOOOK Reading Society
          </p>
        </div>
      </footer>
    </div>
  );
};
