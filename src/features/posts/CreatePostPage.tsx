import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Check, Eye, ImagePlus, Sparkles, Upload } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { generateBookPagePostSvg } from '@/utils/artwork';
import { AppShell } from '@/components/layout/AppShell';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/common/Button';
import { Input, Textarea } from '@/components/common/Input';
import { BookCover } from '@/components/books/BookCover';
import { UserAvatar } from '@/components/users/UserAvatar';

export const CreatePostPage: React.FC = () => {
  useDocumentTitle('Create Post');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { books, currentUser, createPost, showToast } = useBoook();

  const initialBookId = searchParams.get('bookId') || books[0].id;
  const [selectedBookId, setSelectedBookId] = useState(initialBookId);
  const [pageNumber, setPageNumber] = useState('42');
  const [caption, setCaption] = useState('');
  const [quoteText, setQuoteText] = useState(
    'Every reader builds a secret architecture out of the sentences they refuse to forget.'
  );
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [error, setError] = useState('');

  const selectedBook = useMemo(
    () => books.find((b) => b.id === selectedBookId) ?? books[0],
    [books, selectedBookId]
  );

  const generatedPageArt = useMemo(
    () =>
      generateBookPagePostSvg(
        quoteText || selectedBook.editorialNote || selectedBook.description,
        selectedBook.title,
        Number(pageNumber) || 1,
        '#EFE9DD',
        '#252525',
        selectedBook.coverTheme.accent
      ),
    [quoteText, selectedBook, pageNumber]
  );

  const activeImageUrl = uploadedImageUrl || generatedPageArt;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedImageUrl(reader.result);
        showToast({
          title: 'Image attached',
          description: file.name,
          variant: 'success',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (caption.trim().length < 5) {
      setError('Add a brief caption (at least 5 characters) about this page or passage.');
      return;
    }
    setError('');
    createPost({
      bookId: selectedBook.id,
      imageUrl: activeImageUrl,
      caption,
      pageNumber: pageNumber ? Number(pageNumber) : undefined,
    });
    navigate(ROUTES.HOME);
  };

  return (
    <AppShell title="Create Post" subtitle="Share an underlined book page or reading reflection">
      <PageHeader
        eyebrow="Social Reading Journal"
        title="Share a Book Page"
        description="Follow the steps below: attach a page photo, link the canonical book, write your margin note, preview, and publish."
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Form Workflow */}
        <form onSubmit={handlePublish} className="lg:col-span-7 space-y-6">
          {/* Step 1: Upload Image */}
          <section className="editorial-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl font-semibold">
                1. Upload Page Image
              </h3>
              {uploadedImageUrl && (
                <button
                  type="button"
                  onClick={() => setUploadedImageUrl(null)}
                  className="text-xs font-medium text-[var(--color-accent)] hover:underline cursor-pointer"
                >
                  Use typographic page card instead
                </button>
              )}
            </div>

            <label className="flex flex-col items-center justify-center p-6 rounded-[var(--radius-lg)] border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]/50 hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer text-center">
              <Upload className="w-6 h-6 text-[var(--color-accent)] mb-2" />
              <span className="text-sm font-medium text-[var(--color-text-primary)]">
                Click to upload a photograph of your book page
              </span>
              <span className="text-xs text-[var(--color-text-secondary)] mt-1">
                JPG, PNG, or WebP · Or compose a custom typographic quote page below
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {!uploadedImageUrl && (
              <Input
                label="Or Customize Typographic Page Excerpt"
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                leftIcon={<Sparkles className="w-4 h-4" />}
                placeholder="Type the passage printed on the page..."
              />
            )}
          </section>

          {/* Step 2: Select Associated Book */}
          <section className="editorial-card p-6 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold">
              2. Select Associated Book
            </h3>
            <div className="grid sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
              {books.map((book) => {
                const active = book.id === selectedBookId;
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedBookId(book.id)}
                    className={`flex items-center gap-3 p-2.5 rounded-[var(--radius-md)] border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50'
                        : 'border-[var(--color-border)] hover:bg-[var(--color-bg-secondary)]'
                    }`}
                  >
                    <BookCover book={book} size="xs" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">{book.title}</p>
                      <p className="text-xs text-[var(--color-text-secondary)] truncate">
                        {book.author}
                      </p>
                    </div>
                    {active && <Check className="w-4 h-4 text-[var(--color-accent)] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 3 & 4: Caption & Optional Page Number */}
          <section className="editorial-card p-6 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold">
              3. Caption &amp; 4. Page Number
            </h3>
            <Textarea
              label="Your Margin Note / Caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              error={error}
              placeholder="Why did this page stop you? Share your reflection with followers..."
            />
            <div className="max-w-xs">
              <Input
                label="Page Number (Optional)"
                type="number"
                min={1}
                max={selectedBook.pageCount}
                value={pageNumber}
                onChange={(e) => setPageNumber(e.target.value)}
                leftIcon={<BookOpen className="w-4 h-4" />}
                hint={`Total length: ${selectedBook.pageCount} pages`}
              />
            </div>
          </section>

          {/* Step 5 & 6: Preview Toggle & Publish */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsPreviewMode((p) => !p)}
              leftIcon={<Eye className="w-4 h-4" />}
            >
              {isPreviewMode ? 'Hide Mobile Preview' : 'Highlight Live Preview'}
            </Button>
            <Button type="submit" size="lg" leftIcon={<ImagePlus className="w-4 h-4" />}>
              Publish Page Post
            </Button>
          </div>
        </form>

        {/* Step 5: Live Post Preview */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
              5. Live Feed Preview
            </span>
            <span className="text-xs text-[var(--color-accent)] font-medium">
              Updates in real time
            </span>
          </div>

          <article
            className={`editorial-card overflow-hidden transition-all ${
              isPreviewMode ? 'ring-2 ring-[var(--color-accent)]' : ''
            }`}
          >
            <div className="px-5 py-4 flex items-center gap-3">
              <UserAvatar name={currentUser.name} src={currentUser.avatarUrl} size="sm" />
              <div>
                <p className="text-sm font-semibold">{currentUser.name}</p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Just now{pageNumber ? ` · Page ${pageNumber}` : ''}
                </p>
              </div>
            </div>

            <div className="bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]">
              <img
                src={activeImageUrl}
                alt="Post preview"
                className="w-full max-h-[340px] object-cover block"
              />
            </div>

            <div className="p-5 space-y-3">
              <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
                {caption.trim() || 'Your margin note and reading reflection will appear here...'}
              </p>

              <div className="p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-primary)] border border-[var(--color-border)] flex items-center gap-3">
                <BookCover book={selectedBook} size="xs" />
                <div className="min-w-0">
                  <p className="font-editorial text-base font-semibold truncate">
                    {selectedBook.title}
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)] truncate">
                    {selectedBook.author}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </aside>
      </div>
    </AppShell>
  );
};
