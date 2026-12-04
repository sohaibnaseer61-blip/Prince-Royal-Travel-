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
      <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 shadow-xs" aria-hidden="true">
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
      <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 shadow-xs" aria-hidden="true">
        <rect width="28" height="6.7" y="0" fill="#D90012" />
        <rect width="28" height="6.7" y="6.65" fill="#0033A0" />
        <rect width="28" height="6.7" y="13.3" fill="#F2A800" />
      </svg>
    );
  }
  if (code === 'EU') {
    return (
      <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 shadow-xs" aria-hidden="true">
        <rect width="28" height="20" fill="#003399" />
        <circle cx="14" cy="10" r="5.2" fill="none" stroke="#FFCC00" strokeWidth="1.4" strokeDasharray="1.3 1.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 20" className="w-5 h-3.5 rounded-[3px] shrink-0 shadow-xs" aria-hidden="true">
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
    <header className="sticky top-0 z-40 w-full bg-gradient-to-b from-[#03241D]/95 via-[#03241D]/78 to-transparent px-3 sm:px-5 lg:px-8 pt-2.5 sm:pt-3 pb-2 pointer-events-none">
      {/* Floating Deep Forest-Green Rounded Glass Header Container */}
      <div className="pointer-events-auto max-w-[1380px] mx-auto rounded-2xl sm:rounded-[20px] bg-[#063D32]/90 backdrop-blur-xl border border-white/15 shadow-[0_12px_32px_rgba(3,28,22,0.42),inset_0_1px_0_rgba(255,255,255,0.12)] px-2.5 sm:px-4 lg:px-5 h-[60px] sm:h-[68px] flex items-center justify-between gap-2 lg:gap-4 text-white transition-all duration-200">
        {/* Far Left: Original Website Logo Inside Rounded White Logo Container */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            goTo('/');
          }}
          aria-label={settings.company_name}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA69] rounded-xl"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-0.5 shadow-[0_2px_10px_rgba(0,0,0,0.22)] ring-1 ring-white/50 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src={SITE_CONFIG.logoUrl}
              alt={settings.company_name}
              loading="eager"
              decoding="async"
              className="w-full h-full object-contain rounded-lg"
            />
          </span>
          <span className="hidden sm:flex lg:hidden xl:flex flex-col leading-none">
            <span className="font-display text-[17px] xl:text-[19px] font-semibold tracking-tight whitespace-nowrap">
              <span className="text-white">Prince Royal</span>{' '}
              <span className="italic font-medium text-[#E6C56F]">Travel</span>
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#DFBA69]/90 mt-0.5">
              Travel Rental LLC
            </span>
          </span>
        </a>

        {/* Center Navigation (Laptop & Desktop): Preserves Existing 5 Main Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 2xl:gap-6 text-[12px] xl:text-[13.5px] font-medium text-white/90 min-w-0"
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
                className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F3DC9B] ${
                  isActive ? 'text-[#F3DC9B] font-semibold' : ''
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#DFBA69] to-[#F7E5A8] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Rounded Search Square, Rounded Flag/Currency Selector, CTA (md+), Hamburger Square (<lg) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Search Icon Inside Individual Rounded Square Button */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setCurrencyMenuOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={searchOpen ? 'Close site search' : 'Search services, fleet & destinations'}
            aria-expanded={searchOpen}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA69] ${
              searchOpen
                ? 'bg-white/20 border-white/40 text-white'
                : 'bg-white/[0.09] border-white/15 text-white hover:bg-white/[0.18] hover:border-white/30'
            }`}
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
          </button>

          {/* Currency / Locale Selector Inside Rounded Rectangular Button */}
          <div className="relative shrink-0" ref={currencyRef}>
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setCurrencyMenuOpen((prev) => !prev);
              }}
              aria-label={`Currency & Region: ${activeConfig.code} (${activeConfig.label})`}
              aria-expanded={currencyMenuOpen}
              className="h-10 px-2.5 rounded-xl bg-white/[0.09] border border-white/15 hover:bg-white/[0.18] hover:border-white/30 text-white inline-flex items-center gap-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA69]"
            >
              <RegionFlagIcon code={activeConfig.flag} />
              <span className="hidden xl:inline font-mono-num text-xs font-semibold text-white">
                {activeConfig.code}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/85 transition-transform duration-200 ${
                  currencyMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {currencyMenuOpen && (
              <div
                role="menu"
                aria-label="Select Currency"
                className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#063D32]/95 backdrop-blur-xl border border-white/15 shadow-[0_14px_34px_rgba(2,22,18,0.55)] p-1.5 z-50"
              >
                <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">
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
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                        selected
                          ? 'bg-white/18 text-[#F3DC9B] font-semibold'
                          : 'text-white/90 hover:bg-white/10'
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

          {/* Primary Action Button (Tablet/Laptop/Desktop) */}
          <div className="hidden md:block shrink-0">
            <CityButton
              variant="gold"
              icon="calendar"
              onClick={() => {
                setSearchOpen(false);
                setCurrencyMenuOpen(false);
                openBookingModal({ preferredCurrency: currency });
              }}
              className="h-10 min-h-[40px] px-3.5 xl:px-4 rounded-xl text-xs xl:text-[13px]"
            >
              Book Your Trip
            </CityButton>
          </div>

          {/* Hamburger Menu Inside Individual Rounded Square Button (Mobile & Tablet) */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setCurrencyMenuOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-xl bg-white/[0.09] border border-white/15 hover:bg-white/[0.18] hover:border-white/30 text-white inline-flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA69]"
          >
            {mobileOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      {/* Expandable Glass Search Panel */}
      {searchOpen && (
        <div className="pointer-events-auto max-w-[1380px] mx-auto mt-2 rounded-2xl bg-[#063D32]/95 backdrop-blur-xl border border-white/15 shadow-[0_16px_40px_rgba(2,22,18,0.55)] p-3.5 sm:p-4 text-white">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-white/70 absolute left-3.5 pointer-events-none" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rental cars, Armenia tours, Airport transfers, packages, Halal dining..."
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#DFBA69]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 text-white/70 hover:text-white cursor-pointer"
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
                  className="text-left p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 hover:border-[#DFBA69]/50 transition-all flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#DFBA69]">
                      {res.category}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">
                      {res.title}
                    </p>
                    <p className="text-[11px] text-white/70 truncate">{res.subtitle}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#DFBA69] shrink-0" aria-hidden="true" />
                </button>
              ))
            ) : (
              <p className="col-span-full text-xs text-white/75 py-3 px-2">
                No matching tours, vehicles, or services found for &ldquo;{searchQuery}&rdquo;.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mobile & Tablet Rounded Glass Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden max-w-[1380px] mx-auto mt-2 rounded-2xl bg-[#063D32]/95 backdrop-blur-xl border border-white/15 shadow-[0_16px_40px_rgba(2,22,18,0.55)] px-4 py-4 max-h-[82vh] overflow-y-auto text-white">
          <div className="space-y-1.5 pb-4 border-b border-white/12">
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
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/15 text-[#F3DC9B] border border-[#DFBA69]/40'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <NavIcon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F3DC9B]' : 'text-[#DFBA69]/90'}`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="py-3.5 border-b border-white/12 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-white/80 flex items-center gap-1.5">
              <GlobeCurrencyIcon className="w-4 h-4 text-[#DFBA69]" />
              Currency Display
            </span>
            <div className="flex items-center gap-1.5">
              {SUPPORTED_CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code as SupportedCurrency)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono-num text-xs font-semibold cursor-pointer ${
                    currency === c.code
                      ? 'bg-[#DFBA69] text-[#071B3A]'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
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
              className="w-full rounded-xl"
            >
              Book Your Trip
            </CityButton>
            <CallNowButton variant="glass" className="flex-1 rounded-xl" />
            <WhatsAppButton variant="glass" className="flex-1 rounded-xl" />
          </div>
        </div>
      )}
    </header>
  );
}
