import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AtSign, Lock, Mail, User as UserIcon } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { validateEmail, validateUsername } from '@/utils/formatters';
import { BrandLogo } from '@/components/navigation/BrandLogo';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

export const RegisterPage: React.FC = () => {
  useDocumentTitle('Create Account');
  const navigate = useNavigate();
  const { registerAccount } = useBoook();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) nextErrors.name = 'Enter your full name.';
    if (!validateEmail(email)) nextErrors.email = 'Enter a valid email address.';
    if (!validateUsername(username)) {
      nextErrors.username = 'Username must be 3–24 characters (letters, numbers, underscores).';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      nextErrors.terms = 'Please accept the community terms to continue.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    registerAccount({ name, email, username });
    navigate(ROUTES.ONBOARDING);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-[var(--container-xl)] w-full mx-auto flex items-center justify-between">
        <BrandLogo to={ROUTES.LANDING} />
        <Link to={ROUTES.LOGIN} className="text-sm font-medium text-[var(--color-accent)] hover:underline">
          Already a member? Sign in
        </Link>
      </div>

      <div className="w-full max-w-lg mx-auto my-8">
        <div className="editorial-card p-7 sm:p-9">
          <div className="text-center mb-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Join BOOOK
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
              Open your reading library
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1.5">
              Catalog your books, discover kindred readers, and share favourite pages.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
              leftIcon={<UserIcon className="w-4 h-4" />}
              placeholder="Elena Vance"
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                leftIcon={<Mail className="w-4 h-4" />}
                placeholder="elena@example.com"
              />
              <Input
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                error={errors.username}
                leftIcon={<AtSign className="w-4 h-4" />}
                placeholder="elena_reads"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                leftIcon={<Lock className="w-4 h-4" />}
                placeholder="At least 8 characters"
              />
              <Input
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={errors.confirmPassword}
                leftIcon={<Lock className="w-4 h-4" />}
                placeholder="Repeat password"
              />
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 rounded border-[var(--color-border-strong)] accent-[var(--color-accent)]"
                />
                <span>
                  I agree to the{' '}
                  <span className="text-[var(--color-text-primary)] underline">
                    Terms of Service
                  </span>{' '}
                  and{' '}
                  <span className="text-[var(--color-text-primary)] underline">
                    Community Reading Guidelines
                  </span>
                  .
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-[var(--color-danger)] mt-1" role="alert">
                  {errors.terms}
                </p>
              )}
            </div>

            <Button type="submit" fullWidth size="lg" className="mt-2">
              Create Account &amp; Personalize
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--color-text-secondary)] mt-6">
            Already have an account?{' '}
            <Link to={ROUTES.LOGIN} className="font-semibold text-[var(--color-accent)] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <p className="text-center text-xs text-[var(--color-text-tertiary)]">
        BOOOK · Digital Reading Community
      </p>
    </div>
  );
};
