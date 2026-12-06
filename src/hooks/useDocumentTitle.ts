import { useEffect } from 'react';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title.includes('BOOOK') ? title : `${title} — BOOOK`;
    return () => {
      document.title = prev;
    };
  }, [title]);
}
