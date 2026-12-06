import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useBoook } from '@/store/BoookContext';
import { ToastMessage } from '@/types/models';

const ICON_MAP: Record<ToastMessage['variant'], React.ReactNode> = {
  success: <CheckCircle2 className="w-4 h-4 text-[var(--color-success)] shrink-0" />,
  error: <AlertCircle className="w-4 h-4 text-[var(--color-danger)] shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-[var(--color-warning)] shrink-0" />,
  info: <Info className="w-4 h-4 text-[var(--color-info)] shrink-0" />,
};

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useBoook();

  return (
    <div
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[var(--z-toast)] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="pointer-events-auto flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-bg-elevated)] border border-[var(--color-border-strong)] shadow-[var(--shadow-md)]"
          >
            <div className="mt-0.5">{ICON_MAP[toast.variant]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--color-text-primary)]">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
