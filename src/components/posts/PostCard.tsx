import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookOpen, MessageCircle } from 'lucide-react';
import { Post } from '@/types/models';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { formatRelativeDate } from '@/utils/formatters';
import { UserAvatar } from '@/components/users/UserAvatar';
import { BookCover } from '@/components/books/BookCover';
import { LikeButton } from './LikeButton';
import { CommentSection } from './CommentSection';

interface PostCardProps {
  post: Post;
  defaultShowComments?: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  defaultShowComments = false,
}) => {
  const { getUserById, getBookById, toggleLikePost, toggleSavePost } = useBoook();
  const [showComments, setShowComments] = useState(defaultShowComments);

  const author = getUserById(post.userId);
  const book = getBookById(post.bookId);

  if (!author || !book) return null;

  return (
    <article className="editorial-card overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between gap-3">
        <Link
          to={ROUTES.publicProfile(author.username)}
          className="flex items-center gap-3 min-w-0 group"
        >
          <UserAvatar name={author.name} src={author.avatarUrl} size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors truncate">
                {author.name}
              </span>
              <span className="text-xs text-[var(--color-text-tertiary)] truncate">
                @{author.username}
              </span>
            </div>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {formatRelativeDate(post.createdAt)}
              {post.pageNumber ? ` · Page ${post.pageNumber}` : ''}
            </p>
          </div>
        </Link>

        <Link
          to={ROUTES.bookDetails(book.id)}
          className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-subtle)] border border-[var(--color-border)] transition-colors max-w-[220px]"
        >
          <BookOpen className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
          <span className="text-xs font-medium text-[var(--color-text-primary)] truncate">
            {book.title}
          </span>
        </Link>
      </div>

      {/* Page / Reading Image */}
      <div className="bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]">
        <img
          src={post.imageUrl}
          alt={`Reading note for ${book.title} by ${author.name}`}
          className="w-full max-h-[440px] object-cover block"
          loading="lazy"
        />
      </div>

      {/* Body & Associated Book Strip */}
      <div className="p-5">
        <p className="text-sm sm:text-[15px] text-[var(--color-text-primary)] leading-relaxed">
          {post.caption}
        </p>

        <Link
          to={ROUTES.bookDetails(book.id)}
          className="mt-4 p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-strong)] flex items-center gap-3.5 transition-colors group"
        >
          <BookCover book={book} size="xs" />
          <div className="min-w-0 flex-1">
            <p className="font-editorial text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors truncate">
              {book.title}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] truncate">
              {book.author} · {book.publishedYear}
            </p>
          </div>
          <span className="text-xs font-medium text-[var(--color-accent)] shrink-0">
            View book →
          </span>
        </Link>

        {/* Actions */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LikeButton
              isLiked={Boolean(post.isLiked)}
              count={post.likesCount}
              onToggle={() => toggleLikePost(post.id)}
            />
            <button
              type="button"
              onClick={() => setShowComments((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="tabular-nums">{post.commentsCount}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleSavePost(post.id)}
            aria-label={post.isSaved ? 'Remove saved post' : 'Save post'}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              post.isSaved
                ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]'
                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-[var(--color-accent)]' : ''}`} />
            <span>{post.isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {showComments && <CommentSection postId={post.id} />}
      </div>
    </article>
  );
};
