import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bell, Compass, Home, PenSquare, User } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { cn } from '@/utils/formatters';

export const BottomNavigation: React.FC = () => {
  const { unreadNotificationsCount } = useBoook();

  const items = [
    { to: ROUTES.HOME, label: 'Home', icon: Home },
    { to: ROUTES.EXPLORE, label: 'Explore', icon: Compass },
    { to: ROUTES.CREATE_POST, label: 'Create', icon: PenSquare },
    {
      to: ROUTES.ACTIVITY,
      label: 'Activity',
      icon: Bell,
      badge: unreadNotificationsCount,
    },
    { to: ROUTES.PROFILE, label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-[var(--z-sidebar)] h-[var(--mobile-nav-height)] bg-[var(--color-bg-elevated)]/95 backdrop-blur-md border-t border-[var(--color-border)] px-2 flex items-center justify-around"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'relative flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-[var(--radius-md)] text-[11px] font-medium transition-colors min-w-[56px]',
                isActive
                  ? 'text-[var(--color-accent)]'
                  : 'text-[var(--color-text-secondary)]'
              )
            }
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="absolute -top-1 -right-1.5 w-4 h-4 rounded-full bg-[var(--color-accent)] text-[var(--color-text-inverse)] text-[10px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </div>
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
