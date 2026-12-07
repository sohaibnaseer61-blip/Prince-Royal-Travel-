import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { SupportedCurrency } from './CurrencyContext';

export interface BookingPreset {
  serviceType?: string;
  vehicleType?: string;
  pickupLocation?: string;
  destination?: string;
  pickupDate?: string;
  pickupTime?: string;
  returnDate?: string;
  passengers?: string;
  preferredCurrency?: SupportedCurrency;
  paymentMethod?: string;
  notes?: string;
}

interface RouterContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  bookingModalOpen: boolean;
  bookingPreset: BookingPreset;
  openBookingModal: (preset?: BookingPreset) => void;
  closeBookingModal: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset>({});

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((rawPath: string) => {
    const [pathOnly, hash] = rawPath.split('#');
    const nextPath = normalizePath(pathOnly || '/');
    const currentNormalized = normalizePath(window.location.pathname);

    if (nextPath !== currentNormalized) {
      window.history.pushState({}, '', rawPath);
      setCurrentPath(nextPath);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  const openBookingModal = useCallback((preset: BookingPreset = {}) => {
    setBookingPreset(preset);
    setBookingModalOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setBookingModalOpen(false);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        navigate,
        bookingModalOpen,
        bookingPreset,
        openBookingModal,
        closeBookingModal,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
