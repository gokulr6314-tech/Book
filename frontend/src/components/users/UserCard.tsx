import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { User } from '@/types/models';
import { ROUTES } from '@/constants';
import { formatCompactNumber } from '@/utils/formatters';
import { UserAvatar } from './UserAvatar';
import { FollowButton } from './FollowButton';

interface UserCardProps {
  user: User;
  compact?: boolean;
}

export const UserCard: React.FC<UserCardProps> = ({ user, compact = false }) => {
  if (compact) {
    return (
      <div className="flex items-center justify-between gap-3 py-2">
        <Link
          to={ROUTES.publicProfile(user.username)}
          className="flex items-center gap-3 min-w-0 group"
        >
          <UserAvatar name={user.name} src={user.avatarUrl} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors truncate">
              {user.name}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] truncate">
              @{user.username}
            </p>
          </div>
        </Link>
        <FollowButton userId={user.id} size="sm" />
      </div>
    );
  }

  return (
    <article className="editorial-card p-5 flex flex-col justify-between gap-4 hover:border-[var(--color-border-strong)] transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link to={ROUTES.publicProfile(user.username)} className="flex items-center gap-3 min-w-0 group">
            <UserAvatar name={user.name} src={user.avatarUrl} size="md" />
            <div className="min-w-0">
              <h3 className="font-editorial text-xl font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors truncate">
                {user.name}
              </h3>
              <p className="text-xs text-[var(--color-text-secondary)] truncate">
                @{user.username}
                {user.location ? ` · ${user.location}` : ''}
              </p>
            </div>
          </Link>
          <FollowButton userId={user.id} size="sm" />
        </div>

        <p className="text-sm text-[var(--color-text-secondary)] mt-3 line-clamp-2 leading-relaxed">
          {user.bio}
        </p>

        {user.favouriteGenres.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {user.favouriteGenres.slice(0, 3).map((genre) => (
              <span
                key={genre}
                className="px-2 py-0.5 rounded-full text-[11px] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
        <span className="inline-flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" />
          {user.booksReadCount} read
        </span>
        <span>{formatCompactNumber(user.followersCount)} followers</span>
      </div>
    </article>
  );
};
