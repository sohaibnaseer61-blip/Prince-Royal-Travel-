import { Mail, MapPin, PhoneCall } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { CallNowButton, WhatsAppButton } from './ActionButtons';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { navigate } = useRouter();

  const linkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#0A0D12] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <a
                href="/"
                onClick={(e) => linkClick(e, '/')}
                className="inline-flex flex-col items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B43] rounded-2xl"
              >
                <BrandLogo variant="plaque" />
                <span className="font-display text-xl font-semibold bg-gradient-to-r from-white via-[#F6E4B0] to-[#DFBA69] bg-clip-text text-transparent tracking-tight">
                  {SITE_CONFIG.companyName}
                </span>
              </a>
              <p className="mt-2.5 text-sm text-white/70 leading-relaxed max-w-sm">
                Prince Royal Travel — car rental, private chauffeur, airport transfers,
                and curated Caucasus journeys operating across Armenia.
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-white/80">
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#C59B43] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-mono-num font-medium text-white hover:text-[#DFBA69] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C59B43] shrink-0" aria-hidden="true" />
                <span className="text-white/70">{SITE_CONFIG.emailPlaceholder}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-white/70">{SITE_CONFIG.addressPlaceholder}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <CallNowButton variant="gold" label="Call Now" />
              <WhatsAppButton variant="glass" label="WhatsApp Us" />
            </div>
          </div>

          {/* Main Website Pages (All 11 Pages) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
              Company &amp; Travel Desk
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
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
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => linkClick(e, item.path)}
                    className="hover:text-[#DFBA69] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All 12 Dedicated Service Pages */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
              12 Dedicated Services in Armenia
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/70">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`/services/${svc.slug}`}
                    onClick={(e) => linkClick(e, `/services/${svc.slug}`)}
                    className="hover:text-[#DFBA69] transition-colors flex items-center gap-2"
                  >
                    <span className="font-mono-num text-xs text-[#C59B43]">
                      {svc.number}.
                    </span>
                    <span>{svc.shortName}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-white/55 mb-2">
                Social Channels (Editable Placeholders)
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/75">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact-us');
                    }}
                    className="hover:text-[#DFBA69] transition-colors underline underline-offset-4"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName} ·{' '}
            {SITE_CONFIG.legalNamePlaceholder} · Operating in Armenia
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
            <a
              href="/contact-us"
              onClick={(e) => linkClick(e, '/contact-us')}
              className="hover:text-white transition-colors"
            >
              Travel Desk
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
