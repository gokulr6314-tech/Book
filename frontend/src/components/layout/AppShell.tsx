import React from 'react';
import { Sidebar } from '@/components/navigation/Sidebar';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { Header } from '@/components/navigation/Header';

interface AppShellProps {
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  title,
  subtitle,
  headerActions,
  children,
}) => {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <Sidebar />
      <div className="md:pl-[var(--sidebar-width)] flex flex-col min-h-screen">
        <Header title={title} subtitle={subtitle} actions={headerActions} />
        <main className="flex-1 w-full max-w-[var(--container-xl)] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 pb-24 md:pb-12">
          {children}
        </main>
      </div>
      <BottomNavigation />
    </div>
  );
};
