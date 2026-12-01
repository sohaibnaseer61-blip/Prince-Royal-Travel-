import { Globe, Mail, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { MAIN_NAVIGATION, SITE_CONFIG } from '../catalog/siteConfig';
import { CallNowButton, WhatsAppButton } from './ActionButtons';
import { BrandLogo } from './BrandLogo';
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
    <footer className="bg-[#071B3A] text-white border-t border-[#C9A24A]/30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: Official Brand & Contact */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              className="inline-flex flex-col items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] rounded-2xl"
            >
              <BrandLogo variant="plaque" />
              <div>
                <span className="block font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {settings.company_name}
                </span>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24A] mt-0.5">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              Trusted in Yerevan, Armenia for self-drive &amp; chauffeur car rentals, 24/7
              Zvartnots Airport transfers, Armenia sightseeing tours, international packages, Halal
              dining coordination, and business setup support.
            </p>

            <div className="space-y-2.5 text-sm text-white/85">
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#C9A24A] shrink-0" aria-hidden="true" />
                <a
                  href={phoneHref}
                  className="font-mono-num font-semibold text-white hover:text-[#DFBA69] transition-colors"
                >
                  {settings.phone_display} (WhatsApp &amp; Voice)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A24A] shrink-0" aria-hidden="true" />
                <a href={emailHref} className="text-white/85 hover:text-[#DFBA69] transition-colors">
                  {settings.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-white/75">
                  {settings.location} · {settings.hours}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <CallNowButton variant="gold" label="Call Now" />
              <WhatsAppButton variant="glass" label="WhatsApp Desk" />
            </div>
          </div>

          {/* Column 2: The 5 Official Pages */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
              Explore Our 5 Main Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => linkClick(e, item.path)}
                    className="hover:text-[#C9A24A] transition-colors block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/10 space-y-2">
              <p className="text-xs text-white/60 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#C9A24A]" aria-hidden="true" />
                <span>Currency Preferences</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code as SupportedCurrency)}
                    className={`px-2.5 py-1 rounded text-xs font-mono-num font-semibold cursor-pointer border ${
                      currency === c.code
                        ? 'bg-[#C9A24A] text-[#071B3A] border-[#C9A24A]'
                        : 'bg-white/5 text-white/75 border-white/15 hover:border-[#C9A24A]/50'
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Official Banner Preview, Socials & International Desk */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-xl overflow-hidden border border-[#C9A24A]/35 bg-[#041024]">
              <img
                src={SITE_CONFIG.bannerUrl}
                alt="Prince Royal Travel Rental LLC official horizontal branding banner"
                className="w-full h-28 object-cover object-center"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A] mb-2.5">
                Official Channels
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-white/85">
                {socialChannels.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-[#C9A24A] hover:text-[#DFBA69] transition-colors"
                  >
                    <SocialBrandIcon id={social.id} className="w-4 h-4 text-[#C9A24A]" />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5 text-xs text-white/70">
              <ShieldCheck className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Transparent quote-first settlements in USD, AMD, EUR, or GBP · Pay on arrival in
                Yerevan, bank invoice, or payment link on request.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin/SEO Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {settings.company_name} · {SITE_CONFIG.tagline} ·{' '}
            {settings.location}
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/admin"
              onClick={(e) => linkClick(e, '/admin')}
              className="text-[#C9A24A] hover:text-white transition-colors font-medium"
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
