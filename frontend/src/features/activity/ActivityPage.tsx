import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, BookOpen, CheckCheck, Heart, MessageCircle, Sparkles, UserPlus } from 'lucide-react';
import { ROUTES } from '@/constants';
import { NotificationType } from '@/types/models';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatRelativeDate } from '@/utils/formatters';
import { AppShell } from '@/components/layout/AppShell';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/Feedback';
import { UserAvatar } from '@/components/users/UserAvatar';

type ActivityFilter = 'all' | 'unread' | 'follow' | 'like' | 'comment';

const TYPE_ICON: Record<NotificationType, React.ReactNode> = {
  follow: <UserPlus className="w-4 h-4 text-[var(--color-info)]" />,
  like: <Heart className="w-4 h-4 text-[var(--color-accent)] fill-[var(--color-accent)]" />,
  comment: <MessageCircle className="w-4 h-4 text-[var(--color-success)]" />,
  review_like: <Sparkles className="w-4 h-4 text-[var(--color-rating)]" />,
  book_recommendation: <BookOpen className="w-4 h-4 text-[var(--color-accent)]" />,
  milestone: <Bell className="w-4 h-4 text-[var(--color-accent)]" />,
};

export const ActivityPage: React.FC = () => {
  useDocumentTitle('Activity');
  const {
    notifications,
    unreadNotificationsCount,
    getUserById,
    getBookById,
    markNotificationRead,
    markAllNotificationsRead,
  } = useBoook();

  const [filter, setFilter] = useState<ActivityFilter>('all');

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (filter === 'unread') return !n.isRead;
      if (filter === 'follow') return n.type === 'follow';
      if (filter === 'like') return n.type === 'like' || n.type === 'review_like';
      if (filter === 'comment') return n.type === 'comment';
      return true;
    });
  }, [notifications, filter]);

  return (
    <AppShell title="Activity" subtitle="Followers, likes, comments, and book notes">
      <PageHeader
        eyebrow="Notifications"
        title="Reading Activity"
        description={
          unreadNotificationsCount > 0
            ? `You have ${unreadNotificationsCount} unread ${
                unreadNotificationsCount === 1 ? 'notification' : 'notifications'
              }.`
            : 'All notifications are read.'
        }
        actions={
          unreadNotificationsCount > 0 ? (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllNotificationsRead}
              leftIcon={<CheckCheck className="w-4 h-4" />}
            >
              Mark All Read
            </Button>
          ) : undefined
        }
      />

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-6">
        {[
          { id: 'all', label: 'All Activity' },
          { id: 'unread', label: `Unread (${unreadNotificationsCount})` },
          { id: 'follow', label: 'Followers' },
          { id: 'like', label: 'Likes' },
          { id: 'comment', label: 'Comments' },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as ActivityFilter)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--color-accent)] text-[var(--color-text-inverse)] border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filteredNotifications.length > 0 ? (
        <div className="editorial-card divide-y divide-[var(--color-border)] max-w-3xl">
          {filteredNotifications.map((notif) => {
            const actor = getUserById(notif.actorId);
            const book = notif.bookId ? getBookById(notif.bookId) : undefined;
            if (!actor) return null;

            return (
              <div
                key={notif.id}
                onClick={() => markNotificationRead(notif.id)}
                className={`p-4 sm:p-5 flex items-start gap-4 transition-colors cursor-pointer ${
                  notif.isRead
                    ? 'hover:bg-[var(--color-bg-secondary)]/40'
                    : 'bg-[var(--color-accent-soft)]/35 hover:bg-[var(--color-accent-soft)]/50'
                }`}
              >
                <div className="relative shrink-0">
                  <Link to={ROUTES.publicProfile(actor.username)}>
                    <UserAvatar name={actor.name} src={actor.avatarUrl} size="md" />
                  </Link>
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-center shadow-xs">
                    {TYPE_ICON[notif.type]}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
                    <Link
                      to={ROUTES.publicProfile(actor.username)}
                      className="font-semibold hover:text-[var(--color-accent)]"
                    >
                      {actor.name}
                    </Link>{' '}
                    {notif.message}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-secondary)]">
                    <span>{formatRelativeDate(notif.createdAt)}</span>
                    {book && (
                      <Link
                        to={ROUTES.bookDetails(book.id)}
                        className="text-[var(--color-accent)] font-medium hover:underline"
                      >
                        Open {book.title} →
                      </Link>
                    )}
                  </div>
                </div>

                {!notif.isRead && (
                  <span
                    aria-label="Unread indicator"
                    className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] mt-2 shrink-0"
                  />
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No notifications in this view"
          description="When readers follow you, like your page notes, or comment on reviews, they’ll appear here."
          actionLabel="Show All Activity"
          onAction={() => setFilter('all')}
        />
      )}
    </AppShell>
  );
};
