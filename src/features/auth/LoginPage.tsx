import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useBoook } from '@/store/BoookContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { validateEmail } from '@/utils/formatters';
import { BrandLogo } from '@/components/navigation/BrandLogo';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Modal } from '@/components/common/Modal';

export const LoginPage: React.FC = () => {
  useDocumentTitle('Sign In');
  const navigate = useNavigate();
  const { loginWithEmail, loginWithGoogle, showToast } = useBoook();

  const [email, setEmail] = useState('elena@boook.club');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!validateEmail(email)) nextErrors.email = 'Please enter a valid email address.';
    if (password.trim().length < 6)
      nextErrors.password = 'Password must be at least 6 characters.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    loginWithEmail(email);
    navigate(ROUTES.HOME);
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
    navigate(ROUTES.HOME);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(resetEmail)) {
      showToast({
        title: 'Invalid email',
        description: 'Enter the email connected to your BOOOK account.',
        variant: 'error',
      });
      return;
    }
    setResetSent(true);
    showToast({
      title: 'Reset link sent',
      description: `Check ${resetEmail} for recovery instructions.`,
      variant: 'success',
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-[var(--container-xl)] w-full mx-auto flex items-center justify-between">
        <BrandLogo to={ROUTES.LANDING} />
        <Link to={ROUTES.REGISTER} className="text-sm font-medium text-[var(--color-accent)] hover:underline">
          Create an account
        </Link>
      </div>

      <div className="w-full max-w-md mx-auto my-10">
        <div className="editorial-card p-7 sm:p-9">
          <div className="text-center mb-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Welcome Back
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
              Sign in to your library
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1.5">
              Return to your shelves, margin notes, and reading circle.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            fullWidth
            size="lg"
            onClick={handleGoogleLogin}
            className="mb-5"
            leftIcon={
              <svg viewBox="0 0 24 24" className="w-4 h-4">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            }
          >
            Continue with Google
          </Button>

          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--color-border)]" />
            </div>
            <span className="relative px-3 bg-[var(--color-bg-elevated)] text-xs text-[var(--color-text-tertiary)] uppercase tracking-wider">
              or with email
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              leftIcon={<Mail className="w-4 h-4" />}
              placeholder="you@example.com"
            />

            <div>
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                leftIcon={<Lock className="w-4 h-4" />}
                placeholder="Enter your password"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
              />
              <div className="flex justify-end mt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setResetSent(false);
                    setForgotOpen(true);
                  }}
                  className="text-xs font-medium text-[var(--color-accent)] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <Button type="submit" fullWidth size="lg" className="mt-2">
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--color-text-secondary)] mt-6">
            New to BOOOK?{' '}
            <Link to={ROUTES.REGISTER} className="font-semibold text-[var(--color-accent)] hover:underline">
              Create your library
            </Link>
          </p>
        </div>
      </div>

      <p className="text-center text-xs text-[var(--color-text-tertiary)]">
        Demo tip: Use any valid email or Google sign-in to explore the interactive platform.
      </p>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset your password"
        subtitle="We’ll send a recovery link to your inbox."
        size="sm"
      >
        {resetSent ? (
          <div className="space-y-4">
            <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
              A password recovery email has been dispatched to <strong>{resetEmail}</strong>.
            </p>
            <Button fullWidth onClick={() => setForgotOpen(false)}>
              Back to Sign In
            </Button>
          </div>
        ) : (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <Input
              label="Account Email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="elena@boook.club"
            />
            <div className="flex justify-end gap-2.5">
              <Button variant="ghost" onClick={() => setForgotOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send Reset Link</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
