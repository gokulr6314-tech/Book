import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { formatRelativeDate } from '@/utils/formatters';
import { UserAvatar } from '@/components/users/UserAvatar';

interface CommentSectionProps {
  postId: string;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ postId }) => {
  const { comments, getUserById, addComment, currentUser } = useBoook();
  const [draft, setDraft] = useState('');

  const postComments = comments.filter((c) => c.postId === postId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addComment(postId, draft);
    setDraft('');
  };

  return (
    <div className="pt-3 mt-3 border-t border-[var(--color-border)] space-y-3">
      {postComments.length > 0 ? (
        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
          {postComments.map((comment) => {
            const author = getUserById(comment.userId);
            if (!author) return null;
            return (
              <div key={comment.id} className="flex items-start gap-2.5 text-sm">
                <Link to={ROUTES.publicProfile(author.username)} className="shrink-0 mt-0.5">
                  <UserAvatar name={author.name} src={author.avatarUrl} size="xs" />
                </Link>
                <div className="flex-1 min-w-0 bg-[var(--color-bg-secondary)]/70 rounded-[var(--radius-md)] px-3 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={ROUTES.publicProfile(author.username)}
                      className="font-medium text-xs text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                    >
                      {author.name}
                    </Link>
                    <span className="text-[11px] text-[var(--color-text-tertiary)]">
                      {formatRelativeDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--color-text-primary)]/90 mt-0.5 leading-relaxed">
                    {comment.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-[var(--color-text-secondary)] italic">
          No notes yet. Start the margin conversation below.
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <UserAvatar name={currentUser.name} src={currentUser.avatarUrl} size="xs" />
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a thoughtful margin note..."
          className="flex-1 h-9 px-3 rounded-full bg-[var(--color-bg-primary)] border border-[var(--color-border-strong)] text-xs sm:text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-accent)]"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send comment"
          className="w-9 h-9 rounded-full bg-[var(--color-accent)] text-[var(--color-text-inverse)] flex items-center justify-center hover:bg-[var(--color-accent-hover)] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
