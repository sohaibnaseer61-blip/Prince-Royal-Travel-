/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { BookingModal } from './components/BookingModal';
import { FloatingSocialDock } from './components/FloatingSocialDock';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CurrencyProvider } from './context/CurrencyContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { ArmeniaToursPage } from './pages/ArmeniaToursPage';
import { HalalBusinessPage } from './pages/HalalBusinessPage';
import { HomePage } from './pages/HomePage';
import { RentalCarServicesPage } from './pages/RentalCarServicesPage';
import { TourPackagesPage } from './pages/TourPackagesPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

function AppShell() {
  const { currentPath } = useRouter();
  const [gmpQuotaReached, setGmpQuotaReached] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  if (currentPath === '/admin' || currentPath.startsWith('/admin/')) {
    return <AdminDashboardPage />;
  }

  // Core Public Pages with graceful mapping from any legacy URLs
  let page = <HomePage />;
  if (currentPath === '/about-us' || currentPath === '/about') {
    page = <AboutUsPage />;
  } else if (
    currentPath === '/car-rental' ||
    currentPath === '/luxury-car-rental' ||
    currentPath === '/services/car-rental' ||
    currentPath === '/services/luxury-car-rental' ||
    currentPath === '/services/self-drive-car-rental' ||
    currentPath === '/services/long-term-car-rental' ||
    currentPath === '/services/sports-bike-rental'
  ) {
    page = <RentalCarServicesPage />;
  } else if (
    currentPath === '/armenia-tours' ||
    currentPath === '/airport-transfers' ||
    currentPath === '/hotel-booking' ||
    currentPath === '/flight-booking' ||
    currentPath === '/visa-assistance' ||
    currentPath === '/services/airport-pickup-drop' ||
    currentPath === '/services/private-driver-service' ||
    currentPath === '/services/sightseeing-tours' ||
    currentPath === '/services/hotel-booking' ||
    currentPath === '/services/flight-ticket-booking' ||
    currentPath === '/services/visa-assistance'
  ) {
    page = <ArmeniaToursPage />;
  } else if (
    currentPath === '/armenia-tour-packages' ||
    currentPath === '/services/armenia-tour-packages' ||
    currentPath === '/services/travel-packages-worldwide'
  ) {
    page = <TourPackagesPage />;
  } else if (
    currentPath === '/halal-food-business' ||
    currentPath === '/services/halal-food' ||
    currentPath === '/services/business-setup'
  ) {
    page = <HalalBusinessPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#151515]">
      {gmpQuotaReached && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar />
      <main id="main-content" className="flex-1">
        {page}
      </main>
      <Footer />
      <BookingModal />
      <FloatingSocialDock />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CurrencyProvider>
        <SiteContentProvider>
          <AppShell />
          <Analytics />
        </SiteContentProvider>
      </CurrencyProvider>
    </RouterProvider>
  );
}
