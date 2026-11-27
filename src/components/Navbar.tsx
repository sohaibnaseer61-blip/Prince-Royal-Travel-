import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICES } from '../data/services';
import { CityButton, CallNowButton, WhatsAppButton } from './ActionButtons';
import { BrandLogo } from './BrandLogo';

type DropdownKey = 'services' | 'fleet' | 'travel' | null;

export function Navbar() {
  const { currentPath, navigate, openBookingModal } = useRouter();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const goTo = (path: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#0A0D12]/95 backdrop-blur-md border-b border-white/10 text-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            goTo('/');
          }}
          aria-label={SITE_CONFIG.companyName}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B43] rounded-lg"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              aria-expanded={openDropdown === 'services'}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-8 hover:underline cursor-pointer ${
                currentPath.startsWith('/our-services') ||
                currentPath.startsWith('/services/')
                  ? 'text-[#DFBA69] underline'
                  : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full mt-2 w-[540px] bg-[#0B172A] border border-white/15 rounded-xl shadow-2xl p-5 grid grid-cols-2 gap-x-6 gap-y-2 z-50">
                <div className="col-span-2 pb-2 mb-1 border-b border-white/10 flex items-center justify-between">
                  <a
                    href="/our-services"
                    onClick={(e) => {
                      e.preventDefault();
                      goTo('/our-services');
                    }}
                    className="text-xs font-semibold tracking-wide text-[#DFBA69] hover:underline"
                  >
                    View All 12 Services Overview →
                  </a>
                </div>
                {SERVICES.map((svc) => (
                  <a
                    key={svc.id}
                    href={`/services/${svc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(`/services/${svc.slug}`);
                    }}
                    className="py-1.5 text-sm text-white/80 hover:text-[#DFBA69] transition-colors truncate"
                  >
                    <span className="font-mono-num text-xs text-[#C59B43] mr-2">
                      {svc.number}.
                    </span>
                    {svc.shortName}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Tour Packages */}
          <a
            href="/armenia-tour-packages"
            onClick={(e) => {
              e.preventDefault();
              goTo('/armenia-tour-packages');
            }}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-8 hover:underline ${
              currentPath === '/armenia-tour-packages'
                ? 'text-[#DFBA69] underline'
                : ''
            }`}
          >
            Tour Packages
          </a>

          {/* Car Rental Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'fleet' ? null : 'fleet')
              }
              aria-expanded={openDropdown === 'fleet'}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-8 hover:underline cursor-pointer ${
                currentPath === '/car-rental' ||
                currentPath === '/luxury-car-rental'
                  ? 'text-[#DFBA69] underline'
                  : ''
              }`}
            >
              <span>Car Rental</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </button>

            {openDropdown === 'fleet' && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-[#0B172A] border border-white/15 rounded-xl shadow-2xl p-3 flex flex-col gap-1 z-50">
                <a
                  href="/car-rental"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/car-rental');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Car Rental Fleet
                </a>
                <a
                  href="/luxury-car-rental"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/luxury-car-rental');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Luxury Car Rental
                </a>
                <a
                  href="/services/self-drive-car-rental"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/services/self-drive-car-rental');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Self-Drive Rental
                </a>
                <a
                  href="/services/long-term-car-rental"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/services/long-term-car-rental');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Long-Term Car Rental
                </a>
                <a
                  href="/services/sports-bike-rental"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/services/sports-bike-rental');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Sports Bike Rental
                </a>
              </div>
            )}
          </div>

          {/* Travel Desk Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'travel' ? null : 'travel')
              }
              aria-expanded={openDropdown === 'travel'}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-8 hover:underline cursor-pointer ${
                [
                  '/airport-transfers',
                  '/hotel-booking',
                  '/flight-booking',
                  '/visa-assistance',
                  '/contact-us',
                ].includes(currentPath)
                  ? 'text-[#DFBA69] underline'
                  : ''
              }`}
            >
              <span>Travel Desk</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </button>

            {openDropdown === 'travel' && (
              <div className="absolute left-0 top-full mt-2 w-60 bg-[#0B172A] border border-white/15 rounded-xl shadow-2xl p-3 flex flex-col gap-1 z-50">
                <a
                  href="/airport-transfers"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/airport-transfers');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Airport Transfers
                </a>
                <a
                  href="/hotel-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/hotel-booking');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Hotel Booking
                </a>
                <a
                  href="/flight-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/flight-booking');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Flight Booking
                </a>
                <a
                  href="/visa-assistance"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/visa-assistance');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 hover:text-[#DFBA69] transition-colors"
                >
                  Visa Assistance
                </a>
                <div className="my-1 border-t border-white/10" />
                <a
                  href="/contact-us"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo('/contact-us');
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-[#DFBA69] font-medium hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </a>
              </div>
            )}
          </div>

          {/* About Us */}
          <a
            href="/about-us"
            onClick={(e) => {
              e.preventDefault();
              goTo('/about-us');
            }}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white underline-offset-8 hover:underline ${
              currentPath === '/about-us' ? 'text-[#DFBA69] underline' : ''
            }`}
          >
            About Us
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <CityButton
            variant="gold"
            onClick={() => openBookingModal()}
            className="hidden sm:inline-flex"
          >
            Book Your Trip
          </CityButton>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B172A] border-t border-white/10 px-4 py-5 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-4 border-b border-white/10">
            {[
              { label: 'Home', path: '/' },
              { label: 'About Us', path: '/about-us' },
              { label: 'Our Services', path: '/our-services' },
              { label: 'Armenia Tour Packages', path: '/armenia-tour-packages' },
              { label: 'Car Rental', path: '/car-rental' },
              { label: 'Luxury Car Rental', path: '/luxury-car-rental' },
              { label: 'Airport Transfers', path: '/airport-transfers' },
              { label: 'Hotel Booking', path: '/hotel-booking' },
              { label: 'Flight Booking', path: '/flight-booking' },
              { label: 'Visa Assistance', path: '/visa-assistance' },
              { label: 'Contact Us', path: '/contact-us' },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.path);
                }}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPath === item.path
                    ? 'bg-white/10 text-[#DFBA69]'
                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <CityButton
              variant="gold"
              onClick={() => {
                setMobileOpen(false);
                openBookingModal();
              }}
              className="flex-1"
            >
              Book Your Trip
            </CityButton>
            <CallNowButton variant="navy" className="flex-1" />
            <WhatsAppButton variant="glass" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
