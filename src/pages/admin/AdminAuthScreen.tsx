import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck, UserPlus } from 'lucide-react';
import { BrandLogo } from '../../components/BrandLogo';
import { CityButton } from '../../components/ActionButtons';
import { useRouter } from '../../context/RouterContext';
import { apiRequest } from '../../lib/apiClient';

export interface AdminUser {
  username: string;
  role: string;
}

interface AdminAuthScreenProps {
  setupRequired: boolean;
  envPasscodeConfigured: boolean;
  onAuthenticated: (token: string, admin: AdminUser) => void;
}

export function AdminAuthScreen({
  setupRequired,
  envPasscodeConfigured,
  onAuthenticated,
}: AdminAuthScreenProps) {
  const { navigate } = useRouter();

  const [username, setUsername] = useState(envPasscodeConfigured ? 'admin' : '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const resp = await apiRequest<{ token: string; admin: AdminUser }>(
        '/api/admin/auth/login',
        {
          method: 'POST',
          body: {
            username: username.trim() || 'admin',
            password,
          },
        }
      );
      setPassword('');
      onAuthenticated(resp.token, resp.admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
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
            username: username.trim(),
            email: email.trim(),
            password,
          },
        }
      );
      setPassword('');
      setConfirmPassword('');
      onAuthenticated(resp.token, resp.admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete admin setup.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0D12] text-white flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-[1200px] w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#DFBA69] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Public Website</span>
        </button>
        <span className="text-xs text-white/55 inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#C59B43]" aria-hidden="true" />
          <span>Protected Admin Portal</span>
        </span>
      </div>

      <div className="w-full max-w-md mx-auto my-10 bg-[#0B172A] border border-white/15 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-white/10 flex flex-col items-center text-center gap-4 bg-[#0A0D12]/50">
          <BrandLogo variant="compact" />
          <div>
            <h1 className="font-display text-2xl font-semibold text-white">
              {setupRequired ? 'Initial Admin Setup' : 'Prince Royal Travel Admin'}
            </h1>
            <p className="text-xs sm:text-sm text-white/70 mt-1">
              {setupRequired
                ? 'Create the primary administrator account to unlock the dashboard.'
                : envPasscodeConfigured
                  ? 'Sign in with your configured server admin passcode.'
                  : 'Sign in with your administrator credentials.'}
            </p>
          </div>
        </div>

        <form
          onSubmit={setupRequired ? handleSetup : handleLogin}
          className="p-6 sm:p-8 space-y-4"
        >
          {error && (
            <div
              role="alert"
              className="px-4 py-3 rounded-lg bg-red-950/70 border border-red-500/40 text-xs sm:text-sm text-red-200"
            >
              {error}
            </div>
          )}

          {!envPasscodeConfigured && (
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold text-white/80 mb-1.5"
              >
                Admin Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={setupRequired ? 'e.g. princeroyal_admin' : 'Enter username'}
                className="w-full h-11 px-3.5 rounded-lg bg-[#0A0D12] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
              />
            </div>
          )}

          {setupRequired && (
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-white/80 mb-1.5"
              >
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@princeroyalarmenia.com"
                className="w-full h-11 px-3.5 rounded-lg bg-[#0A0D12] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-white/80 mb-1.5"
            >
              {envPasscodeConfigured ? 'Admin Passcode' : 'Password'}
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete={setupRequired ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                setupRequired
                  ? 'Min 10 chars (upper, lower, number)'
                  : 'Enter password'
              }
              className="w-full h-11 px-3.5 rounded-lg bg-[#0A0D12] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
            />
          </div>

          {setupRequired && (
            <div>
              <label
                htmlFor="admin-confirm-password"
                className="block text-xs font-semibold text-white/80 mb-1.5"
              >
                Confirm Password
              </label>
              <input
                id="admin-confirm-password"
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full h-11 px-3.5 rounded-lg bg-[#0A0D12] border border-white/20 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
              />
            </div>
          )}

          <div className="pt-2">
            <CityButton type="submit" variant="gold" className="w-full">
              {setupRequired ? (
                <span className="inline-flex items-center gap-2">
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{loading ? 'Creating Account...' : 'Claim Admin Account'}</span>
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
          </div>
        </form>
      </div>

      <p className="text-center text-xs text-white/45">
        Prince Royal Travel Rental LLC · Session tokens are verified on the server and never stored in browser storage.
      </p>
    </div>
  );
}
