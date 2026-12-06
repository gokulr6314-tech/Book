import React from 'react';
import { BoookProvider } from '@/store/BoookContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <BoookProvider>{children}</BoookProvider>;
};
