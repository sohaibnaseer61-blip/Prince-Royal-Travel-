import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { MAIN_NAVIGATION } from '../catalog/siteConfig';
import { CityButton, CallNowButton, WhatsAppButton } from './ActionButtons';
import { BrandLogo } from './BrandLogo';
import {
  CompassRouteIcon,
  GlobeCurrencyIcon,
  HalalDiningIcon,
  HomeNavIcon,
  LuggageTourIcon,
  LuxuryCarIcon,
} from './ModernIcons';

const NAV_ICONS: Record<string, typeof HomeNavIcon> = {
  '/': HomeNavIcon,
  '/car-rental': LuxuryCarIcon,
  '/armenia-tours': CompassRouteIcon,
  '/armenia-tour-packages': LuggageTourIcon,
  '/halal-food-business': HalalDiningIcon,
};

export function Navbar() {
  const { currentPath, navigate, openBookingModal } = useRouter();
  const { settings } = useSiteContent();
  const { currency, setCurrency } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const goTo = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#071B3A]/95 backdrop-blur-md border-b border-[#C9A24A]/30 text-white">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-[66px] sm:h-[76px] flex items-center justify-between gap-3">
        {/* Zone 1: Official Prince Royal Circular Crest & Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            goTo('/');
          }}
          aria-label={settings.company_name}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] rounded-xl"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Zone 2: Exact 5 Main Pages Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-white/85"
        >
          {MAIN_NAVIGATION.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.path);
                }}
                className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#DFBA69] ${
                  isActive ? 'text-[#DFBA69] font-semibold' : ''
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#C9A24A] to-[#F5DC96] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Modern Currency Switcher + Single Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden xl:inline-flex relative items-center gap-1.5 pl-2.5 pr-2 h-10 rounded-lg bg-white/[0.08] border border-white/15 hover:border-[#C9A24A]/50 transition-colors">
            <GlobeCurrencyIcon className="w-4 h-4 text-[#DFBA69] shrink-0" />
            <label htmlFor="nav-currency" className="sr-only">
              Preferred Currency
            </label>
            <select
              id="nav-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
              className="appearance-none bg-transparent pr-5 text-xs font-mono-num font-semibold text-white focus:outline-none cursor-pointer"
            >
              {SUPPORTED_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#071B3A] text-white">
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none w-3.5 h-3.5 text-[#DFBA69]/85 absolute right-2"
              aria-hidden="true"
            />
          </div>

          <CityButton
            variant="gold"
            icon="calendar"
            onClick={() => openBookingModal({ preferredCurrency: currency })}
            className="hidden md:inline-flex"
          >
            Book Your Trip
          </CityButton>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/[0.06] border border-white/15 text-white hover:bg-white/12 hover:border-[#C9A24A]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5 text-[#DFBA69]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#071B3A] border-t border-[#C9A24A]/25 px-4 py-5 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1.5 pb-4 border-b border-white/10">
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                item.path === '/' ? currentPath === '/' : currentPath === item.path;
              const NavIcon = NAV_ICONS[item.path] || HomeNavIcon;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(item.path);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#C9A24A]/15 text-[#DFBA69] border border-[#C9A24A]/35'
                      : 'text-white/90 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <NavIcon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#DFBA69]' : 'text-[#C9A24A]/85'}`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="py-4 border-b border-white/10 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white/75 flex items-center gap-1.5">
              <GlobeCurrencyIcon className="w-4 h-4 text-[#DFBA69]" />
              Currency Display
            </span>
            <div className="flex items-center gap-1.5">
              {SUPPORTED_CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  className={`px-2.5 py-1.5 rounded-md font-mono-num text-xs font-semibold cursor-pointer ${
                    currency === c.code
                      ? 'bg-[#C9A24A] text-[#071B3A]'
                      : 'bg-white/10 text-white/80'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-2.5">
            <CityButton
              variant="gold"
              icon="calendar"
              onClick={() => {
                setMobileOpen(false);
                openBookingModal({ preferredCurrency: currency });
              }}
              className="w-full"
            >
              Book Your Trip
            </CityButton>
            <CallNowButton variant="navy" className="flex-1" />
            <WhatsAppButton variant="glass" className="flex-1" />
          </div>
        </div>
      )}
    </header>
  );
}
