import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { LandingPage } from '@/features/landing/LandingPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { RegisterPage } from '@/features/auth/RegisterPage';
import { OnboardingPage } from '@/features/onboarding/OnboardingPage';
import { HomePage } from '@/features/home/HomePage';
import { ExplorePage } from '@/features/explore/ExplorePage';
import { SearchPage } from '@/features/search/SearchPage';
import { BookDetailsPage } from '@/features/books/BookDetailsPage';
import { MyLibraryPage } from '@/features/library/MyLibraryPage';
import { CreatePostPage } from '@/features/posts/CreatePostPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { ActivityPage } from '@/features/activity/ActivityPage';
import { SettingsPage } from '@/features/settings/SettingsPage';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.LANDING} element={<LandingPage />} />
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
        <Route path={ROUTES.ONBOARDING} element={<OnboardingPage />} />
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.EXPLORE} element={<ExplorePage />} />
        <Route path={ROUTES.SEARCH} element={<SearchPage />} />
        <Route path={ROUTES.BOOK_DETAILS} element={<BookDetailsPage />} />
        <Route path={ROUTES.LIBRARY} element={<MyLibraryPage />} />
        <Route path={ROUTES.CREATE_POST} element={<CreatePostPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.PUBLIC_PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.ACTIVITY} element={<ActivityPage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </BrowserRouter>
  );
};
