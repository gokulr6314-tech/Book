import React from 'react';
import { AppProviders } from '@/app/providers/AppProviders';
import { AppRouter } from '@/app/router';
import { ToastContainer } from '@/components/common/Toast';

export const App: React.FC = () => {
  return (
    <AppProviders>
      <AppRouter />
      <ToastContainer />
    </AppProviders>
  );
};

export default App;
