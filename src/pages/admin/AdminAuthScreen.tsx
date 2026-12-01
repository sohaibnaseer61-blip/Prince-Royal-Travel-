import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { BrandLogo } from '../../components/BrandLogo';
import { CityButton } from '../../components/ActionButtons';
import { useRouter } from '../../context/RouterContext';
import { apiRequest } from '../../lib/apiClient';

export interface AdminUser {
  username: string;
  email: string;
  role: string;
}

interface AdminAuthScreenProps {
  setupRequired: boolean;
  envPasscodeConfigured: boolean;
  onAuthenticated: (token: string, admin: AdminUser) => void;
}

type AuthMode = 'login' | 'setup' | 'forgot_request' | 'forgot_verify';

export function AdminAuthScreen({
  setupRequired,
  envPasscodeConfigured,
  onAuthenticated,
}: AdminAuthScreenProps) {
  const { navigate } = useRouter();

  const [mode, setMode] = useState<AuthMode>(setupRequired ? 'setup' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');
    if (!email.trim()) {
      setError('Please enter your administrator email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setLoading(true);
    try {
      const resp = await apiRequest<{ token: string; admin: AdminUser }>(
        '/api/admin/auth/login',
        {
          method: 'POST',
          body: {
            email: email.trim().toLowerCase(),
            password,
          },
        }
      );
      setPassword('');
      onAuthenticated(resp.token, resp.admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Incorrect email address or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid Gmail or administrator email address.');
      return;
    }
    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      setError('Password must be at least 8 characters and include uppercase, lowercase, and a number.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const resp = await apiRequest<{ token: string; admin: AdminUser }>(
        '/api/admin/auth/setup',
        {
          method: 'POST',
          body: {
            email: cleanEmail,
            password,
          },
        }
      );
      setPassword('');
      setConfirmPassword('');
      onAuthenticated(resp.token, resp.admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create admin account.');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestResetCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter your registered administrator email address.');
      return;
    }

    setLoading(true);
    try {
      const resp = await apiRequest<{
        success: boolean;
        mailConfigured: boolean;
        message: string;
      }>('/api/admin/auth/forgot-password', {
        method: 'POST',
        body: { email: cleanEmail },
      });
      setInfoMessage(resp.message);
      setMode('forgot_verify');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to request verification code.');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    const cleanEmail = email.trim().toLowerCase();
    if (!/^\d{6}$/.test(resetCode.trim())) {
      setError('Please enter the 6-digit verification code sent to your email.');
      return;
    }
    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      setError('New password must be at least 8 characters and include uppercase, lowercase, and a number.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const resp = await apiRequest<{ success: boolean; message: string }>(
        '/api/admin/auth/reset-password',
        {
          method: 'POST',
          body: {
            email: cleanEmail,
            code: resetCode.trim(),
            newPassword: password,
          },
        }
      );
      setPassword('');
      setConfirmPassword('');
      setResetCode('');
      setInfoMessage(resp.message || 'Password updated successfully. Please sign in.');
      setMode('login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset password.');
    } finally {
      setLoading(false);
    }
  };

  const titleText =
    mode === 'setup'
      ? 'Create Admin Account'
      : mode === 'forgot_request'
        ? 'Reset Admin Password'
        : mode === 'forgot_verify'
          ? 'Enter Verification Code'
          : 'Prince Royal Travel Admin';

  const subtitleText =
    mode === 'setup'
      ? 'Enter your own Gmail address and choose your secure password to activate the Admin Panel.'
      : mode === 'forgot_request'
        ? 'Enter your administrator Gmail address to receive a 6-digit password reset code.'
        : mode === 'forgot_verify'
          ? 'Enter the 6-digit verification code sent to your inbox and set a new password.'
          : envPasscodeConfigured
            ? 'Sign in with your administrator email and configured server passcode.'
            : 'Sign in with your administrator email address and password.';

  const currentSubmitHandler =
    mode === 'setup'
      ? handleSetup
      : mode === 'forgot_request'
        ? handleRequestResetCode
        : mode === 'forgot_verify'
          ? handleCompleteReset
          : handleLogin;

  return (
    <div className="min-h-screen bg-[#07152C] text-white flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-[1200px] w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#DFBA69] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Public Website</span>
        </button>
        <span className="text-xs text-[#BAE6FD] inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#DFBA69]" aria-hidden="true" />
          <span>Protected Admin Portal</span>
        </span>
      </div>

      <div className="w-full max-w-md mx-auto my-8 bg-[#0B172A] border border-[#DFBA69]/35 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-white/10 flex flex-col items-center text-center gap-4 bg-[#061124]">
          <BrandLogo variant="compact" />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {titleText}
            </h1>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
              {subtitleText}
            </p>
          </div>
        </div>

        <form onSubmit={currentSubmitHandler} className="p-6 sm:p-8 space-y-4">
          {error && (
            <div
              role="alert"
              className="px-4 py-3 rounded-lg bg-red-950/75 border border-red-500/45 text-xs sm:text-sm text-red-200"
            >
              {error}
            </div>
          )}

          {infoMessage && (
            <div
              role="status"
              className="px-4 py-3 rounded-lg bg-emerald-950/70 border border-emerald-500/45 text-xs sm:text-sm text-emerald-200 flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{infoMessage}</span>
            </div>
          )}

          {/* Email Address Input */}
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-white/85 mb-1.5"
            >
              Admin Email Address (Gmail)
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-[#DFBA69]/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your-admin@gmail.com"
                className="w-full h-11 pl-10 pr-3.5 rounded-lg bg-[#07152C] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#DFBA69]"
              />
            </div>
          </div>

          {/* 6-Digit Reset Verification Code */}
          {mode === 'forgot_verify' && (
            <div>
              <label
                htmlFor="admin-reset-code"
                className="block text-xs font-semibold text-white/85 mb-1.5"
              >
                6-Digit Verification Code
              </label>
              <input
                id="admin-reset-code"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value.replace(/[^\d]/g, '').slice(0, 6))}
                placeholder="Enter 6-digit code"
                className="w-full h-11 px-3.5 rounded-lg bg-[#07152C] border border-white/20 font-mono-num tracking-[0.25em] text-sm text-white placeholder:text-white/35 placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-[#DFBA69]"
              />
            </div>
          )}

          {/* Password Field with Show/Hide Toggle */}
          {mode !== 'forgot_request' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-white/85"
                >
                  {mode === 'forgot_verify'
                    ? 'New Password'
                    : envPasscodeConfigured
                      ? 'Admin Passcode'
                      : 'Password'}
                </label>
                {mode === 'login' && !envPasscodeConfigured && (
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setInfoMessage('');
                      setPassword('');
                      setMode('forgot_request');
                    }}
                    className="text-xs font-medium text-[#DFBA69] hover:text-white transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={
                    mode === 'setup' || mode === 'forgot_verify'
                      ? 'new-password'
                      : 'current-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === 'setup' || mode === 'forgot_verify'
                      ? 'Min 8 chars (upper, lower, number)'
                      : 'Enter your password'
                  }
                  className="w-full h-11 pl-3.5 pr-11 rounded-lg bg-[#07152C] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#DFBA69]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-white/65 hover:text-[#DFBA69] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Confirm Password (Setup & Reset Verify) */}
          {(mode === 'setup' || mode === 'forgot_verify') && (
            <div>
              <label
                htmlFor="admin-confirm-password"
                className="block text-xs font-semibold text-white/85 mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="admin-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full h-11 pl-3.5 pr-11 rounded-lg bg-[#07152C] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#DFBA69]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-white/65 hover:text-[#DFBA69] transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="pt-2 space-y-3">
            <CityButton type="submit" variant="gold" className="w-full">
              {mode === 'setup' ? (
                <span className="inline-flex items-center gap-2">
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{loading ? 'Creating Account...' : 'Create Admin Account'}</span>
                </span>
              ) : mode === 'forgot_request' ? (
                <span className="inline-flex items-center gap-2">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{loading ? 'Sending Code...' : 'Send Verification Code'}</span>
                </span>
              ) : mode === 'forgot_verify' ? (
                <span className="inline-flex items-center gap-2">
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>{loading ? 'Updating Password...' : 'Save New Password'}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  {envPasscodeConfigured ? (
                    <KeyRound className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Lock className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{loading ? 'Verifying...' : 'Sign In to Dashboard'}</span>
                </span>
              )}
            </CityButton>

            {(mode === 'forgot_request' || mode === 'forgot_verify') && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setInfoMessage('');
                  setPassword('');
                  setConfirmPassword('');
                  setMode('login');
                }}
                className="w-full py-2 text-xs font-medium text-white/75 hover:text-[#DFBA69] transition-colors cursor-pointer"
              >
                ← Back to Admin Sign In
              </button>
            )}
          </div>
        </form>
      </div>

      <p className="text-center text-xs text-white/50">
        Prince Royal Travel Rental LLC · Passwords are salted &amp; hashed with scrypt on the server.
      </p>
    </div>
  );
}
