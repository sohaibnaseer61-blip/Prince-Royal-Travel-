import { ChevronRight } from 'lucide-react';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { IMAGES, MAIN_NAVIGATION, SITE_CONFIG } from '../catalog/siteConfig';
import { CallNowButton, WhatsAppButton } from './ActionButtons';
import { BrandLogo } from './BrandLogo';
import { FooterDrivingCar } from './FooterDrivingCar';
import {
  GlobeCurrencyIcon,
  MailDuotoneIcon,
  MapPinDuotoneIcon,
  PhoneDuotoneIcon,
  ShieldVerifiedIcon,
} from './ModernIcons';
import { ResilientImage } from './ResilientImage';
import { SocialBrandIcon } from './SocialBrandIcons';

export function Footer() {
  const { navigate } = useRouter();
  const { settings, phoneHref, emailHref, socialChannels } = useSiteContent();
  const { currency, setCurrency } = useCurrency();

  const linkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="relative overflow-hidden bg-[#071B3A] text-white border-t border-[#C9A24A]/45">
      {/* Full-Bleed Ultra-HD Black Mercedes-Benz S-Class & Nighttime City Skyline Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ResilientImage
          src={IMAGES.footerBackdrop}
          alt=""
          className="w-full h-full object-cover object-[64%_68%] sm:object-[62%_64%] lg:object-[center_62%] opacity-100 brightness-[1.06] contrast-[1.07] saturate-[1.05]"
        />
        {/* Animated Moving Golden Reflection Across the S-Class Showcase */}
        <div className="animate-footer-light-sweep absolute inset-y-0 -left-1/3 w-[140%] mix-blend-soft-light" />
        {/* Measured Left-Weighted Dark Royal Navy Overlay Keeping the Right-Side Car Crisp & Bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B3A]/86 via-[#071B3A]/56 to-[#071B3A]/16" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041024]/78 via-[#071B3A]/16 to-[#071B3A]/44" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,rgba(223,186,105,0.12),transparent_52%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DFBA69]/85 to-transparent" />
      </div>

      {/* Animated Driving Mercedes-Benz S-Class (Behind Foreground Content) */}
      <FooterDrivingCar />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pr-14 sm:pr-16 xl:pr-10 pt-16 pb-24 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 xl:gap-12 pb-14 border-b border-white/15">
          {/* Column 1: Company Branding, Logo & Direct Concierge Contact */}
          <div className="md:col-span-2 lg:col-span-5 space-y-6">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              className="group inline-flex flex-col sm:flex-row sm:items-center items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] rounded-2xl"
            >
              <BrandLogo variant="plaque" className="shrink-0" />
              <div className="drop-shadow-[0_2px_10px_rgba(4,16,36,0.75)]">
                <span className="block font-display text-2xl sm:text-[26px] font-semibold text-white tracking-tight leading-tight">
                  Prince Royal <span className="italic font-medium text-[#DFBA69]">Travel</span>
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA69] mt-1">
                  Travel Rental LLC · {SITE_CONFIG.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm text-white/85 leading-relaxed max-w-md drop-shadow-[0_1px_4px_rgba(4,16,36,0.65)]">
              Trusted in Yerevan, Armenia for self-drive &amp; chauffeur car rentals, 24/7
              Zvartnots Airport transfers, Armenia sightseeing tours, international packages, Halal
              dining coordination, and business setup support.
            </p>

            <div className="space-y-3 text-sm text-white/95">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#071B3A]/75 backdrop-blur-md border border-[#C9A24A]/40 text-[#DFBA69] flex items-center justify-center shrink-0">
                  <PhoneDuotoneIcon className="w-4 h-4" />
                </span>
                <a
                  href={phoneHref}
                  className="font-mono-num font-semibold text-white hover:text-[#DFBA69] transition-colors"
                >
                  {settings.phone_display} (WhatsApp &amp; Voice)
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#071B3A]/75 backdrop-blur-md border border-[#C9A24A]/40 text-[#DFBA69] flex items-center justify-center shrink-0">
                  <MailDuotoneIcon className="w-4 h-4" />
                </span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-1">
                  <a
                    href="mailto:info@princeroyaltravel.com"
                    className="text-white hover:text-[#DFBA69] transition-colors font-medium"
                  >
                    info@princeroyaltravel.com
                  </a>
                  {settings.email &&
                    settings.email.toLowerCase() !== 'info@princeroyaltravel.com' && (
                      <>
                        <span className="text-white/45" aria-hidden="true">
                          ·
                        </span>
                        <a
                          href={emailHref}
                          className="text-white/85 hover:text-[#DFBA69] transition-colors"
                        >
                          {settings.email}
                        </a>
                      </>
                    )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#071B3A]/75 backdrop-blur-md border border-[#C9A24A]/40 text-[#DFBA69] flex items-center justify-center shrink-0">
                  <MapPinDuotoneIcon className="w-4 h-4" />
                </span>
                <div className="text-white/90 pt-0.5 space-y-0.5">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=172+Bashinjaghyan+St,+Yerevan,+Armenia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:text-[#DFBA69] underline-offset-4 hover:underline transition-colors font-medium"
                  >
                    Office, 172 Bashinjaghyan St, Yerevan, Armenia.
                  </a>
                  <span className="block text-xs text-white/75">{settings.hours}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <CallNowButton variant="gold" label="Call Now" />
              <WhatsAppButton variant="glass" label="WhatsApp Desk" />
            </div>
          </div>

          {/* Column 2: Navigation Links & Currency Selector */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA69] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm text-white/90">
                {MAIN_NAVIGATION.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => linkClick(e, item.path)}
                      className="group inline-flex items-center gap-2 py-1 text-white/90 hover:text-[#DFBA69] transition-colors"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#C9A24A]/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#DFBA69]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFBA69] flex items-center gap-1.5">
                <GlobeCurrencyIcon className="w-4 h-4 text-[#DFBA69]" />
                <span>Select Currency</span>
              </p>
              <div className="grid grid-cols-4 gap-2 max-w-[272px]">
                {SUPPORTED_CURRENCIES.map((c) => {
                  const isActive = currency === c.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrency(c.code as SupportedCurrency)}
                      aria-pressed={isActive}
                      className={`h-10 rounded-lg text-xs font-mono-num font-semibold cursor-pointer border transition-all duration-200 ${
                        isActive
                          ? 'bg-[#C9A24A] text-[#071B3A] border-[#DFBA69] shadow-[0_6px_18px_rgba(201,162,74,0.32)]'
                          : 'bg-[#071B3A]/60 backdrop-blur-md text-white/90 border-white/20 hover:border-[#C9A24A]/70 hover:text-[#DFBA69]'
                      }`}
                    >
                      {c.code}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 3: Official Social Media Channels & Glass Settlement Information Card */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA69] mb-4">
                Official Channels
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {socialChannels.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#071B3A]/62 backdrop-blur-md border border-white/20 hover:border-[#C9A24A] hover:bg-[#071B3A]/82 transition-all duration-200 text-xs sm:text-sm font-medium text-white hover:text-[#DFBA69]"
                  >
                    <SocialBrandIcon
                      id={social.id}
                      variant="brand"
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-105"
                    />
                    <span className="truncate">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Glass-Effect Payment & Quote Settlement Card */}
            <div className="p-5 rounded-2xl bg-[#071B3A]/62 backdrop-blur-xl border border-[#C9A24A]/40 shadow-[0_14px_34px_rgba(4,16,36,0.45)] flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-[#C9A24A]/15 border border-[#C9A24A]/45 text-[#DFBA69] flex items-center justify-center shrink-0">
                <ShieldVerifiedIcon className="w-5 h-5" />
              </span>
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFBA69]">
                  Payment &amp; Booking Terms
                </p>
                <p className="text-xs sm:text-[13px] text-white/92 leading-relaxed">
                  Transparent quote-first settlements in USD, AMD, EUR, or GBP. Pay on arrival in
                  Yerevan, bank invoice, or payment link on request.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Site Utility Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/80">
          <p>
            © {new Date().getFullYear()} {settings.company_name} · {SITE_CONFIG.tagline} ·{' '}
            {settings.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/admin"
              onClick={(e) => linkClick(e, '/admin')}
              className="text-[#DFBA69] hover:text-white transition-colors font-medium"
            >
              Admin Portal
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              XML Sitemap
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
