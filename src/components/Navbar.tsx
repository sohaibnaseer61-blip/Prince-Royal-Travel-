import { useState, useEffect, useMemo, useRef } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import {
  SUPPORTED_CURRENCIES,
  SupportedCurrency,
  useCurrency,
} from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { ARMENIA_DESTINATIONS } from '../catalog/destinations';
import { FLEET_CATEGORIES } from '../catalog/fleet';
import { TOUR_PACKAGES } from '../catalog/packages';
import { SERVICES } from '../catalog/services';
import { MAIN_NAVIGATION, SITE_CONFIG } from '../catalog/siteConfig';
import { CityButton, CallNowButton, WhatsAppButton } from './ActionButtons';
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

function RegionFlagIcon({ code }: { code: string }) {
  if (code === 'UK') {
    return (
      <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10" aria-hidden="true">
        <rect width="28" height="20" fill="#012169" />
        <path d="M0 0L28 20M28 0L0 20" stroke="#FFFFFF" strokeWidth="3.6" />
        <path d="M0 0L28 20M28 0L0 20" stroke="#C8102E" strokeWidth="1.8" />
        <path d="M14 0V20M0 10H28" stroke="#FFFFFF" strokeWidth="5.4" />
        <path d="M14 0V20M0 10H28" stroke="#C8102E" strokeWidth="3.2" />
      </svg>
    );
  }
  if (code === 'AM') {
    return (
      <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10" aria-hidden="true">
        <rect width="28" height="6.7" y="0" fill="#D90012" />
        <rect width="28" height="6.7" y="6.65" fill="#0033A0" />
        <rect width="28" height="6.7" y="13.3" fill="#F2A800" />
      </svg>
    );
  }
  if (code === 'EU') {
    return (
      <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10" aria-hidden="true">
        <rect width="28" height="20" fill="#003399" />
        <circle cx="14" cy="10" r="5.2" fill="none" stroke="#FFCC00" strokeWidth="1.4" strokeDasharray="1.3 1.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 ring-1 ring-black/10" aria-hidden="true">
      <rect width="28" height="20" fill="#FFFFFF" />
      <rect width="28" height="2.8" y="0" fill="#B22234" />
      <rect width="28" height="2.8" y="5.7" fill="#B22234" />
      <rect width="28" height="2.8" y="11.4" fill="#B22234" />
      <rect width="28" height="2.9" y="17.1" fill="#B22234" />
      <rect width="12.5" height="10.8" fill="#3C3B6E" />
      <circle cx="3.2" cy="2.8" r="0.8" fill="#FFFFFF" />
      <circle cx="6.2" cy="2.8" r="0.8" fill="#FFFFFF" />
      <circle cx="9.2" cy="2.8" r="0.8" fill="#FFFFFF" />
      <circle cx="4.7" cy="5.4" r="0.8" fill="#FFFFFF" />
      <circle cx="7.7" cy="5.4" r="0.8" fill="#FFFFFF" />
      <circle cx="3.2" cy="8" r="0.8" fill="#FFFFFF" />
      <circle cx="6.2" cy="8" r="0.8" fill="#FFFFFF" />
      <circle cx="9.2" cy="8" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  path: string;
}

export function Navbar() {
  const { currentPath, navigate, openBookingModal } = useRouter();
  const { settings } = useSiteContent();
  const { currency, setCurrency, activeConfig } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const currencyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
        setCurrencyMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const goTo = (path: string) => {
    setMobileOpen(false);
    setSearchOpen(false);
    setCurrencyMenuOpen(false);
    navigate(path);
  };

  const searchIndex = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];
    for (const nav of MAIN_NAVIGATION) {
      items.push({
        id: `nav-${nav.path}`,
        title: nav.label,
        subtitle: 'Main Website Page',
        category: 'Pages',
        path: nav.path,
      });
    }
    for (const car of FLEET_CATEGORIES) {
      items.push({
        id: `fleet-${car.id}`,
        title: car.name,
        subtitle: `${car.passengers} · ${car.driveOptions}`,
        category: 'Rental Fleet',
        path: '/car-rental',
      });
    }
    for (const dest of ARMENIA_DESTINATIONS) {
      items.push({
        id: `dest-${dest.id}`,
        title: dest.name,
        subtitle: `${dest.region} · ${dest.driveTimeFromYerevan}`,
        category: 'Armenia Tours',
        path: '/armenia-tours',
      });
    }
    for (const pkg of TOUR_PACKAGES) {
      items.push({
        id: `pkg-${pkg.id}`,
        title: pkg.title,
        subtitle: pkg.routeSummary,
        category: 'Tour Packages',
        path: '/armenia-tour-packages',
      });
    }
    for (const svc of SERVICES) {
      const targetPath =
        svc.slug === 'halal-food' || svc.slug === 'business-setup'
          ? '/halal-food-business'
          : svc.slug.includes('car') || svc.slug.includes('bike')
          ? '/car-rental'
          : svc.slug.includes('package')
          ? '/armenia-tour-packages'
          : '/armenia-tours';
      items.push({
        id: `svc-${svc.id}`,
        title: svc.shortName,
        subtitle: svc.seoLead,
        category: svc.category,
        path: targetPath,
      });
    }
    return items;
  }, []);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return searchIndex.slice(0, 6);
    }
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [searchIndex, searchQuery]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-slate-200/90 shadow-[0_4px_20px_rgba(7,27,58,0.06)] text-[#071B3A]">
      <div className="max-w-[1380px] mx-auto px-3 sm:px-5 lg:px-8 h-[66px] sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Left Zone: Original Prince Royal Travel Logo & Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            goTo('/');
          }}
          aria-label={settings.company_name}
          className="group inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] rounded-xl"
        >
          <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white ring-1 ring-[#C9A24A]/70 shadow-sm flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src={SITE_CONFIG.logoUrl}
              alt={settings.company_name}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center scale-[1.04]"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[14px] sm:text-[18px] xl:text-[20px] font-semibold tracking-tight whitespace-nowrap shrink-0">
              <span className="text-[#071B3A]">Prince Royal</span>{' '}
              <span className="italic font-medium text-[#9E7823]">Travel</span>
            </span>
            <span className="hidden sm:block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9E7823] mt-0.5">
              Travel Rental LLC
            </span>
          </span>
        </a>

        {/* Center Navigation: Royal Navy Blue Links with Subtle Gold Hover & Generous Spacing */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center justify-center gap-5 2xl:gap-7 text-[13.5px] 2xl:text-[14px] font-semibold text-[#071B3A] min-w-0"
        >
          {MAIN_NAVIGATION.map((item) => {
            const isActive =
              item.path === '/' ? currentPath === '/' : currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.path);
                }}
                className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C9A24A] ${
                  isActive ? 'text-[#9E7823]' : 'text-[#071B3A]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#C9A24A] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Search, Currency Selector, Gold Book Your Trip Button, Responsive Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Search Button */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setCurrencyMenuOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={searchOpen ? 'Close site search' : 'Search services, fleet & destinations'}
            aria-expanded={searchOpen}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] ${
              searchOpen
                ? 'bg-[#071B3A] border-[#071B3A] text-white'
                : 'bg-[#F5F6F8] border-slate-200 text-[#071B3A] hover:border-[#C9A24A] hover:text-[#9E7823]'
            }`}
          >
            {searchOpen ? <X className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" /> : <Search className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
          </button>

          {/* Currency / Locale Selector */}
          <div className="relative shrink-0" ref={currencyRef}>
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setCurrencyMenuOpen((prev) => !prev);
              }}
              aria-label={`Currency & Region: ${activeConfig.code} (${activeConfig.label})`}
              aria-expanded={currencyMenuOpen}
              className="h-9 sm:h-10 px-2 sm:px-2.5 rounded-lg bg-[#F5F6F8] border border-slate-200 hover:border-[#C9A24A] text-[#071B3A] inline-flex items-center gap-1.5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]"
            >
              <RegionFlagIcon code={activeConfig.flag} />
              <span className="hidden sm:inline font-mono-num text-xs font-semibold text-[#071B3A]">
                {activeConfig.code}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#071B3A]/75 transition-transform duration-200 ${
                  currencyMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {currencyMenuOpen && (
              <div
                role="menu"
                aria-label="Select Currency"
                className="absolute right-0 mt-2 w-52 rounded-xl bg-white border border-slate-200 shadow-[0_14px_34px_rgba(7,27,58,0.14)] p-1.5 z-50 text-[#071B3A]"
              >
                <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Currency Display
                </p>
                {SUPPORTED_CURRENCIES.map((c) => {
                  const selected = c.code === currency;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        setCurrency(c.code as SupportedCurrency);
                        setCurrencyMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#071B3A] text-[#DFBA69] font-semibold'
                          : 'text-[#071B3A] hover:bg-[#F5F6F8]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <RegionFlagIcon code={c.flag} />
                        <span>{c.label}</span>
                      </span>
                      <span className="font-mono-num text-[11px] opacity-90">
                        {c.code} ({c.symbol})
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Primary Gold CTA: Book Your Trip (#C9A24A with Royal Navy #071B3A text) */}
          <div className="hidden md:block shrink-0">
            <CityButton
              variant="cta"
              icon="calendar"
              onClick={() => {
                setSearchOpen(false);
                setCurrencyMenuOpen(false);
                openBookingModal({ preferredCurrency: currency });
              }}
              className="h-10 min-h-[40px] px-4 rounded-lg bg-[#C9A24A] hover:bg-[#DFBA69] text-[#071B3A] text-xs xl:text-[13px] font-semibold shadow-sm"
            >
              Book Your Trip
            </CityButton>
          </div>

          {/* Mobile & Tablet Navigation Trigger */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setCurrencyMenuOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#F5F6F8] border border-slate-200 hover:border-[#C9A24A] text-[#071B3A] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]"
          >
            {mobileOpen ? <X className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" /> : <Menu className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Panel (White & Navy Surface) */}
      {searchOpen && (
        <div className="border-t border-slate-200 bg-white shadow-[0_14px_34px_rgba(7,27,58,0.1)]">
          <div className="max-w-[1380px] mx-auto px-3 sm:px-5 lg:px-8 py-4 text-[#071B3A]">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rental cars, Armenia tours, Airport transfers, packages, Halal dining..."
                className="w-full h-11 pl-10 pr-10 rounded-lg bg-[#F5F6F8] border border-slate-200 text-sm text-[#071B3A] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#C9A24A] focus:bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 text-slate-500 hover:text-[#071B3A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[55vh] overflow-y-auto">
              {filteredResults.length > 0 ? (
                filteredResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => goTo(res.path)}
                    className="text-left p-2.5 rounded-lg bg-[#F5F6F8] hover:bg-white border border-slate-200 hover:border-[#C9A24A] transition-all flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9E7823]">
                        {res.category}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#071B3A] truncate">
                        {res.title}
                      </p>
                      <p className="text-[11px] text-slate-600 truncate">{res.subtitle}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9A24A] shrink-0" aria-hidden="true" />
                  </button>
                ))
              ) : (
                <p className="col-span-full text-xs text-slate-600 py-3 px-2">
                  No matching tours, vehicles, or services found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white shadow-[0_14px_34px_rgba(7,27,58,0.12)] px-4 py-4 max-h-[82vh] overflow-y-auto text-[#071B3A]">
          <div className="max-w-[1380px] mx-auto space-y-4">
            <div className="space-y-1 pb-4 border-b border-slate-200">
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
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#071B3A] text-[#DFBA69]'
                        : 'text-[#071B3A] hover:bg-[#F5F6F8] hover:text-[#9E7823]'
                    }`}
                  >
                    <NavIcon
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#DFBA69]' : 'text-[#C9A24A]'}`}
                    />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="pb-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#071B3A] flex items-center gap-1.5">
                <GlobeCurrencyIcon className="w-4 h-4 text-[#C9A24A]" />
                Currency Display
              </span>
              <div className="flex items-center gap-1.5">
                {SUPPORTED_CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code as SupportedCurrency)}
                    className={`px-2.5 py-1.5 rounded-md font-mono-num text-xs font-semibold cursor-pointer border transition-colors ${
                      currency === c.code
                        ? 'bg-[#071B3A] text-[#DFBA69] border-[#071B3A]'
                        : 'bg-[#F5F6F8] text-[#071B3A] border-slate-200 hover:border-[#C9A24A]'
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <CityButton
                variant="cta"
                icon="calendar"
                onClick={() => {
                  setMobileOpen(false);
                  openBookingModal({ preferredCurrency: currency });
                }}
                className="w-full rounded-lg bg-[#C9A24A] hover:bg-[#DFBA69] text-[#071B3A]"
              >
                Book Your Trip
              </CityButton>
              <CallNowButton variant="navy" className="flex-1 rounded-lg" />
              <WhatsAppButton variant="animated" className="flex-1 rounded-lg" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
