import React from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, Plus, Search } from 'lucide-react';
import { ROUTES } from '@/constants';
import { BrandLogo } from './BrandLogo';
import { SearchBar } from './SearchBar';
import { Button } from '@/components/common/Button';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, actions }) => {
  return (
    <header className="sticky top-0 z-[var(--z-header)] bg-[var(--color-bg-primary)]/92 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 h-[var(--header-height)] flex items-center justify-between gap-4">
        {/* Left: Mobile Logo or Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="md:hidden">
            <BrandLogo to={ROUTES.HOME} size="sm" />
          </div>
          {title && (
            <div className="hidden md:block min-w-0">
              <h1 className="font-editorial text-2xl font-semibold text-[var(--color-text-primary)] truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-[var(--color-text-secondary)] truncate">{subtitle}</p>
              )}
            </div>
          )}
        </div>

        {/* Center: SearchBar */}
        <div className="hidden sm:block flex-1 max-w-md">
          <SearchBar />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to={ROUTES.SEARCH}
            aria-label="Search"
            className="sm:hidden p-2 rounded-full text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]"
          >
            <Search className="w-5 h-5" />
          </Link>
          <Link
            to={ROUTES.LIBRARY}
            aria-label="My Library"
            className="md:hidden p-2 rounded-full text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]"
          >
            <BookMarked className="w-5 h-5" />
          </Link>
          {actions}
          <Link to={ROUTES.CREATE_POST} className="hidden md:inline-flex">
            <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
              Share Page
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
