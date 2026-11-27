/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { AirportTransfersPage } from './pages/AirportTransfersPage';
import { CarRentalPage } from './pages/CarRentalPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { FlightBookingPage } from './pages/FlightBookingPage';
import { HomePage } from './pages/HomePage';
import { HotelBookingPage } from './pages/HotelBookingPage';
import { LuxuryCarRentalPage } from './pages/LuxuryCarRentalPage';
import { OurServicesPage } from './pages/OurServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { TourPackagesPage } from './pages/TourPackagesPage';
import { VisaAssistancePage } from './pages/VisaAssistancePage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

function AppShell() {
  const { currentPath } = useRouter();

  if (currentPath === '/admin' || currentPath.startsWith('/admin/')) {
    return <AdminDashboardPage />;
  }

  let page = <HomePage />;
  if (currentPath === '/about-us') {
    page = <AboutUsPage />;
  } else if (currentPath === '/our-services') {
    page = <OurServicesPage />;
  } else if (currentPath === '/armenia-tour-packages') {
    page = <TourPackagesPage />;
  } else if (currentPath === '/car-rental') {
    page = <CarRentalPage />;
  } else if (currentPath === '/luxury-car-rental') {
    page = <LuxuryCarRentalPage />;
  } else if (currentPath === '/airport-transfers') {
    page = <AirportTransfersPage />;
  } else if (currentPath === '/hotel-booking') {
    page = <HotelBookingPage />;
  } else if (currentPath === '/flight-booking') {
    page = <FlightBookingPage />;
  } else if (currentPath === '/visa-assistance') {
    page = <VisaAssistancePage />;
  } else if (currentPath === '/contact-us') {
    page = <ContactUsPage />;
  } else if (currentPath.startsWith('/services/')) {
    const slug = currentPath.replace('/services/', '');
    page = <ServiceDetailPage slug={slug} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0A0D12]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {page}
      </main>
      <Footer />
      <BookingModal />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
