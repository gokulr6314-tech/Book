import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Sparkles, Upload } from 'lucide-react';
import { LITERARY_GENRES, ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { generateAvatarSvg } from '@/utils/artwork';
import { BrandLogo } from '@/components/navigation/BrandLogo';
import { Button } from '@/components/common/Button';
import { Input, Textarea } from '@/components/common/Input';
import { BookCover } from '@/components/books/BookCover';
import { UserAvatar } from '@/components/users/UserAvatar';
import { FollowButton } from '@/components/users/FollowButton';

const TOTAL_STEPS = 7;

const STEP_TITLES = [
  'Basic Information',
  'Profile Picture & Bio',
  'Favourite Genres',
  'Favourite Books',
  'Two Featured Books',
  'Suggested Readers',
  'Welcome to BOOOK',
];

export const OnboardingPage: React.FC = () => {
  useDocumentTitle('Onboarding');
  const navigate = useNavigate();
  const { currentUser, books, users, completeOnboarding, showToast } = useBoook();

  const [step, setStep] = useState(1);

  // Step 1: Basic info
  const [name, setName] = useState(currentUser.name);
  const [location, setLocation] = useState(currentUser.location ?? 'Lisbon, Portugal');
  const [readingGoal, setReadingGoal] = useState(String(currentUser.yearlyReadingGoal || 24));

  // Step 2: Avatar & bio
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl);
  const [bio, setBio] = useState(currentUser.bio);

  // Step 3: Genres
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    currentUser.favouriteGenres.length > 0
      ? currentUser.favouriteGenres
      : ['Literary Fiction', 'Speculative & Sci-Fi', 'Philosophy']
  );

  // Step 4: Favourite books
  const [favouriteBookIds, setFavouriteBookIds] = useState<string[]>(
    books.slice(0, 4).map((b) => b.id)
  );

  // Step 5: Two featured books
  const [featuredBookIds, setFeaturedBookIds] = useState<string[]>(
    currentUser.featuredBookIds.length === 2
      ? currentUser.featuredBookIds
      : [books[0].id, books[1].id]
  );

  const suggestedReaders = users.filter(
    (u) => u.id !== currentUser.id && u.id !== 'user-spam-01'
  );

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const toggleFavouriteBook = (bookId: string) => {
    setFavouriteBookIds((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  };

  const toggleFeaturedBook = (bookId: string) => {
    setFeaturedBookIds((prev) => {
      if (prev.includes(bookId)) return prev.filter((id) => id !== bookId);
      if (prev.length >= 2) return [prev[1], bookId];
      return [...prev, bookId];
    });
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNext = () => {
    if (step === 3 && selectedGenres.length === 0) {
      showToast({
        title: 'Choose at least one genre',
        description: 'This helps us tailor your Explore shelves.',
        variant: 'warning',
      });
      return;
    }
    if (step === 5 && featuredBookIds.length !== 2) {
      showToast({
        title: 'Select 2 featured books',
        description: 'Pick two signature books to display at the top of your profile.',
        variant: 'warning',
      });
      return;
    }
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    }
  };

  const handleFinish = () => {
    completeOnboarding({
      name,
      location,
      yearlyReadingGoal: Number(readingGoal) || 24,
      bio,
      avatarUrl,
      favouriteGenres: selectedGenres,
      favouriteBookIds,
      featuredBookIds,
    });
    navigate(ROUTES.HOME);
  };

  const avatarPaletteOptions = ['#804B50', '#2C3A47', '#32483B', '#5D4C46', '#45627A'];

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <BrandLogo to={ROUTES.LANDING} size="sm" />
          <div className="text-xs font-medium text-[var(--color-text-secondary)]">
            Step {step} of {TOTAL_STEPS} · {STEP_TITLES[step - 1]}
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-1 bg-[var(--color-bg-secondary)]">
          <div
            className="h-full bg-[var(--color-accent)] transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="editorial-card p-6 sm:p-9"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 1 · Basic Information
                  </p>
                  <h1 className="font-editorial text-3xl font-semibold mt-1">
                    Introduce yourself to the library
                  </h1>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    Set your display name, city, and annual reading intention.
                  </p>
                </div>
                <div className="space-y-4">
                  <Input
                    label="Display Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      label="City / Reading Room"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Lisbon, Portugal"
                    />
                    <Input
                      label="2026 Reading Goal (Books)"
                      type="number"
                      min={1}
                      max={365}
                      value={readingGoal}
                      onChange={(e) => setReadingGoal(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 2 · Profile Picture &amp; Bio
                  </p>
                  <h1 className="font-editorial text-3xl font-semibold mt-1">
                    Your reader portrait &amp; bio
                  </h1>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    Upload a portrait or select a monogram tone, and share what draws you to books.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <UserAvatar name={name || currentUser.name} src={avatarUrl} size="xl" />
                  <div className="space-y-3">
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-subtle)] text-sm font-medium cursor-pointer transition-colors">
                      <Upload className="w-4 h-4" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                      />
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[var(--color-text-secondary)]">Or monogram:</span>
                      {avatarPaletteOptions.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setAvatarUrl(generateAvatarSvg(name || 'Reader', color))}
                          aria-label={`Select ${color} monogram`}
                          className="w-6 h-6 rounded-full border border-white shadow-sm cursor-pointer hover:scale-110 transition-transform"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <Textarea
                  label="Reader Bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="What are you drawn to reading? Favourite authors, genres, or habits..."
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 3 · Favourite Genres
                  </p>
                  <h1 className="font-editorial text-3xl font-semibold mt-1">
                    Select the shelves you gravitate toward
                  </h1>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    Choose as many literary traditions and subjects as you enjoy ({selectedGenres.length} selected).
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {LITERARY_GENRES.map((genre) => {
                    const selected = selectedGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => toggleGenre(genre)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                          selected
                            ? 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] border-[var(--color-accent)]'
                            : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                        <span>{genre}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 4 · Favourite Books
                  </p>
                  <h1 className="font-editorial text-3xl font-semibold mt-1">
                    Seed your personal library
                  </h1>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    Tap any books you’ve already read and loved ({favouriteBookIds.length} selected).
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[420px] overflow-y-auto pr-1">
                  {books.map((book) => {
                    const selected = favouriteBookIds.includes(book.id);
                    return (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => toggleFavouriteBook(book.id)}
                        className={`text-left p-2.5 rounded-[var(--radius-md)] border transition-all cursor-pointer ${
                          selected
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50'
                            : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                        }`}
                      >
                        <div className="relative">
                          <BookCover book={book} size="md" className="w-full" />
                          {selected && (
                            <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center shadow">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="font-editorial text-sm font-semibold mt-2 line-clamp-1">
                          {book.title}
                        </p>
                        <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-1">
                          {book.author}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 5 · Two Featured Books
                  </p>
                  <h1 className="font-editorial text-3xl font-semibold mt-1">
                    Choose your two signature books
                  </h1>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    These two editions are pinned prominently on your profile header ({featuredBookIds.length}/2 selected).
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[420px] overflow-y-auto pr-1">
                  {books.map((book) => {
                    const index = featuredBookIds.indexOf(book.id);
                    const selected = index !== -1;
                    return (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => toggleFeaturedBook(book.id)}
                        className={`text-left p-2.5 rounded-[var(--radius-md)] border transition-all cursor-pointer ${
                          selected
                            ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/60'
                            : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                        }`}
                      >
                        <div className="relative">
                          <BookCover book={book} size="md" className="w-full" />
                          {selected && (
                            <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[var(--color-accent)] text-white text-[11px] font-semibold">
                              Slot {index + 1}
                            </span>
                          )}
                        </div>
                        <p className="font-editorial text-sm font-semibold mt-2 line-clamp-1">
                          {book.title}
                        </p>
                        <p className="text-[11px] text-[var(--color-text-secondary)] line-clamp-1">
                          {book.author}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 6 · Suggested Readers
                  </p>
                  <h1 className="font-editorial text-3xl font-semibold mt-1">
                    Follow readers with kindred taste
                  </h1>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    Their book page notes and reviews will appear in your Home feed.
                  </p>
                </div>

                <div className="divide-y divide-[var(--color-border)]">
                  {suggestedReaders.map((reader) => (
                    <div key={reader.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <UserAvatar name={reader.name} src={reader.avatarUrl} size="md" />
                        <div className="min-w-0">
                          <p className="font-editorial text-xl font-semibold truncate">
                            {reader.name}
                          </p>
                          <p className="text-xs text-[var(--color-text-secondary)] truncate">
                            @{reader.username} · {reader.favouriteGenres.slice(0, 2).join(', ')}
                          </p>
                          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 line-clamp-1">
                            {reader.bio}
                          </p>
                        </div>
                      </div>
                      <FollowButton userId={reader.id} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="text-center py-6 space-y-5">
                <div className="w-14 h-14 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)] flex items-center justify-center mx-auto">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Step 7 · Complete
                  </p>
                  <h1 className="font-editorial text-4xl font-semibold mt-1">
                    Your reading room is ready, {name || currentUser.name}
                  </h1>
                  <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md mx-auto mt-2 leading-relaxed">
                    We’ve added {favouriteBookIds.length} favourite editions to your library and
                    pinned your two signature books to your profile.
                  </p>
                </div>

                <div className="flex justify-center gap-4 pt-2">
                  {featuredBookIds.map((id) => {
                    const book = books.find((b) => b.id === id);
                    return book ? <BookCover key={id} book={book} size="sm" /> : null;
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer Controls */}
        <div className="flex items-center justify-between pt-6">
          <Button
            variant="ghost"
            onClick={() => (step > 1 ? setStep((s) => s - 1) : navigate(ROUTES.HOME))}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            {step > 1 ? 'Back' : 'Skip for now'}
          </Button>

          {step < TOTAL_STEPS ? (
            <Button onClick={handleNext} rightIcon={<ArrowRight className="w-4 h-4" />}>
              Continue
            </Button>
          ) : (
            <Button onClick={handleFinish} size="lg" rightIcon={<Check className="w-4 h-4" />}>
              Enter BOOOK
            </Button>
          )}
        </div>
      </main>
    </div>
  );
};
