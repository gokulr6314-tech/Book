import React from 'react';
import { AlertTriangle, BookOpen, RefreshCw } from 'lucide-react';
import { cn } from '@/utils/formatters';
import { Button } from './Button';
import { Modal } from './Modal';

export const LoadingSkeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={cn(
      'animate-pulse rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)]',
      className
    )}
  />
);

export const BookCardSkeleton: React.FC = () => (
  <div className="space-y-3">
    <LoadingSkeleton className="aspect-[2/3] w-full rounded-[var(--radius-md)]" />
    <LoadingSkeleton className="h-4 w-4/5" />
    <LoadingSkeleton className="h-3 w-3/5" />
  </div>
);

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}) => (
  <div
    className={cn(
      'editorial-panel p-8 md:p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto',
      className
    )}
  >
    <div className="w-12 h-12 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)] mb-4">
      {icon ?? <BookOpen className="w-5 h-5" />}
    </div>
    <h3 className="font-editorial text-2xl font-semibold text-[var(--color-text-primary)]">
      {title}
    </h3>
    <p className="text-sm text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">
      {description}
    </p>
    {actionLabel && onAction && (
      <Button variant="primary" size="md" onClick={onAction} className="mt-5">
        {actionLabel}
      </Button>
    )}
  </div>
);

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to load this shelf',
  description = 'Something interrupted the request. Please try again in a moment.',
  onRetry,
}) => (
  <div className="rounded-[var(--radius-lg)] border border-[var(--color-accent-border)] bg-[var(--color-danger-soft)] p-8 text-center max-w-lg mx-auto">
    <AlertTriangle className="w-7 h-7 text-[var(--color-danger)] mx-auto mb-3" />
    <h3 className="font-editorial text-2xl font-semibold text-[var(--color-text-primary)]">
      {title}
    </h3>
    <p className="text-sm text-[var(--color-text-secondary)] mt-1.5">{description}</p>
    {onRetry && (
      <Button
        variant="outline"
        size="sm"
        onClick={onRetry}
        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        className="mt-4"
      >
        Try again
      </Button>
    )}
  </div>
);

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
}) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
    <div className="flex items-center justify-end gap-3 mt-6">
      <Button variant="ghost" onClick={onClose}>
        {cancelLabel}
      </Button>
      <Button
        variant={variant}
        onClick={() => {
          onConfirm();
          onClose();
        }}
      >
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);
