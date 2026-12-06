import React from 'react';
import { LibraryTab } from '@/types/models';
import { cn } from '@/utils/formatters';

export interface LibraryTabItem {
  id: LibraryTab;
  label: string;
  count: number;
}

interface LibraryTabsProps {
  tabs: LibraryTabItem[];
  activeTab: LibraryTab;
  onChange: (tab: LibraryTab) => void;
}

export const LibraryTabs: React.FC<LibraryTabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-[var(--color-border)]"
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'px-3.5 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 -mb-[1px] transition-colors inline-flex items-center gap-2 cursor-pointer',
              isActive
                ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                'px-1.5 py-0.5 rounded-full text-[11px] tabular-nums',
                isActive
                  ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-active)]'
                  : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]'
              )}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
