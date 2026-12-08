import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { IMAGES, MAIN_NAVIGATION, SITE_CONFIG } from '../catalog/siteConfig';
import { CallNowButton, WhatsAppButton } from './ActionButtons';
import { BrandLogo } from './BrandLogo';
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
    <footer className="relative overflow-hidden bg-[#071B3A] text-white border-t border-[#C9A24A]/40">
      {/* Scenic Background Image & Balanced Contrast Scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <ResilientImage
          src={IMAGES.footerBackdrop}
          alt=""
          className="w-full h-full object-cover object-center opacity-100 brightness-[1.04] contrast-[1.05] saturate-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071B3A]/64 via-[#071B3A]/48 to-[#041024]/72" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Column 1: Official Circular Prince Royal Brand Logo & Contact */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              className="inline-flex flex-col sm:flex-row sm:items-center items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] rounded-2xl"
            >
              <BrandLogo variant="plaque" className="shrink-0" />
              <div className="drop-shadow-[0_2px_8px_rgba(4,16,36,0.7)]">
                <span className="block font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {settings.company_name}
                </span>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBA69] mt-1">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm text-white/85 leading-relaxed max-w-md drop-shadow-[0_1px_4px_rgba(4,16,36,0.6)]">
              Trusted in Yerevan, Armenia for self-drive &amp; chauffeur car rentals, 24/7
              Zvartnots Airport transfers, Armenia sightseeing tours, international packages, Halal
              dining coordination, and business setup support.
            </p>

            <div className="space-y-2.5 text-sm text-white/90">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#071B3A]/75 border border-[#C9A24A]/35 text-[#DFBA69] flex items-center justify-center shrink-0">
                  <PhoneDuotoneIcon className="w-4 h-4" />
                </span>
                <a
                  href={phoneHref}
                  className="font-mono-num font-semibold text-white hover:text-[#DFBA69] transition-colors"
                >
                  {settings.phone_display} (WhatsApp &amp; Voice)
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#071B3A]/75 border border-[#C9A24A]/35 text-[#DFBA69] flex items-center justify-center shrink-0">
                  <MailDuotoneIcon className="w-4 h-4" />
                </span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5">
                  <a
                    href="mailto:info@princeroyaltravel.com"
                    className="text-white/95 hover:text-[#DFBA69] transition-colors font-medium"
                  >
                    info@princeroyaltravel.com
                  </a>
                  {settings.email &&
                    settings.email.toLowerCase() !== 'info@princeroyaltravel.com' && (
                      <>
                        <span className="text-white/40" aria-hidden="true">
                          ·
                        </span>
                        <a href={emailHref} className="text-white/85 hover:text-[#DFBA69] transition-colors">
                          {settings.email}
                        </a>
                      </>
                    )}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#071B3A]/75 border border-[#C9A24A]/35 text-[#DFBA69] flex items-center justify-center shrink-0">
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

          {/* Column 2: Official Navigation Pages */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#DFBA69]">
              Explore Our Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => linkClick(e, item.path)}
                    className="hover:text-[#DFBA69] transition-colors block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/15 space-y-2">
              <p className="text-xs text-white/75 flex items-center gap-1.5">
                <GlobeCurrencyIcon className="w-4 h-4 text-[#DFBA69]" />
                <span>Currency Preferences</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code as SupportedCurrency)}
                    className={`px-2.5 py-1 rounded text-xs font-mono-num font-semibold cursor-pointer border transition-colors ${
                      currency === c.code
                        ? 'bg-[#C9A24A] text-[#071B3A] border-[#C9A24A]'
                        : 'bg-[#071B3A]/72 text-white/90 border-white/25 hover:border-[#C9A24A]/60'
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Socials & International Desk */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFBA69] mb-2.5">
                Official Channels
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-white/90">
                {socialChannels.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#071B3A]/75 border border-white/20 hover:border-[#C9A24A] hover:text-[#DFBA69] transition-colors"
                  >
                    <SocialBrandIcon id={social.id} variant="brand" className="w-4 h-4 shrink-0" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#071B3A]/75 border border-white/20 flex items-start gap-2.5 text-xs text-white/90">
              <ShieldVerifiedIcon className="w-5 h-5 text-[#DFBA69] shrink-0 mt-0.5" />
              <span>
                Transparent quote-first settlements in USD, AMD, EUR, or GBP · Pay on arrival in
                Yerevan, bank invoice, or payment link on request.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin/SEO Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {settings.company_name} · {SITE_CONFIG.tagline} ·{' '}
            {settings.location}
          </p>
          <div className="flex items-center gap-5">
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
