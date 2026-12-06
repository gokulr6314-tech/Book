import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Bell,
  BookMarked,
  Compass,
  Home,
  PenSquare,
  Search,
  Settings,
  User,
} from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { UserAvatar } from '@/components/users/UserAvatar';
import { BrandLogo } from './BrandLogo';
import { cn } from '@/utils/formatters';

export const Sidebar: React.FC = () => {
  const { currentUser, unreadNotificationsCount } = useBoook();

  const navItems = [
    { to: ROUTES.HOME, label: 'Home', icon: Home },
    { to: ROUTES.EXPLORE, label: 'Explore', icon: Compass },
    { to: ROUTES.SEARCH, label: 'Search', icon: Search },
    { to: ROUTES.LIBRARY, label: 'My Library', icon: BookMarked },
    { to: ROUTES.CREATE_POST, label: 'Create Post', icon: PenSquare },
    {
      to: ROUTES.ACTIVITY,
      label: 'Activity',
      icon: Bell,
      badge: unreadNotificationsCount,
    },
    { to: ROUTES.PROFILE, label: 'Profile', icon: User },
    { to: ROUTES.SETTINGS, label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:flex fixed inset-y-0 left-0 z-[var(--z-sidebar)] w-[var(--sidebar-width)] flex-col justify-between bg-[var(--color-bg-primary)] border-r border-[var(--color-border)] px-4 py-6"
    >
      <div className="space-y-8">
        <div className="px-2.5">
          <BrandLogo to={ROUTES.HOME} />
          <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-tertiary)] mt-1.5">
            Reading Society
          </p>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]'
                  )
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--color-accent)] text-[var(--color-text-inverse)] tabular-nums">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Signed-in reader card */}
      <div className="pt-4 border-t border-[var(--color-border)]">
        <Link
          to={ROUTES.PROFILE}
          className="flex items-center gap-3 p-2.5 rounded-[var(--radius-md)] hover:bg-[var(--color-bg-secondary)] transition-colors"
        >
          <UserAvatar name={currentUser.name} src={currentUser.avatarUrl} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
              {currentUser.name}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] truncate">
              @{currentUser.username}
            </p>
          </div>
        </Link>
      </div>
    </aside>
  );
};
