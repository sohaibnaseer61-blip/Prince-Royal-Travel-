import { Check } from 'lucide-react';
import { CityButton, CallNowButton, WhatsAppButton } from '../components/ActionButtons';
import { BrandLogo } from '../components/BrandLogo';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';

export function AboutUsPage() {
  const { navigate, openBookingModal } = useRouter();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
  ];

  return (
    <>
      <SeoHead
        title="About Us | Prince Royal Travel & Luxury Car Rental"
        description="Learn about Prince Royal Travel in Armenia, our car rental fleet, private driver services, airport transfers, and bespoke travel assistance for international guests."
        canonicalPath="/about-us"
        breadcrumbs={breadcrumbs}
      />

      <PageHero
        title="About Prince Royal Travel"
        subtitle="Dedicated transportation, curated sightseeing, and personalized travel assistance designed for international visitors exploring Armenia."
        image={IMAGES.yerevanCascade}
        imageAlt="Yerevan Cascade complex and pink tuff cityscape at twilight in Armenia"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Book Your Trip"
        primaryCtaService="Armenia Travel Consultation"
      />

      <section className="py-16 sm:py-24 bg-white text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828]">
              Who We Are · {SITE_CONFIG.companyName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0D12] leading-tight">
              Seamless Caucasus Hospitality Paired With Modern Ground Transport
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Operating across Armenia, we unite reliable vehicle hire with
              attentive travel planning for guests arriving from the United
              Kingdom, Europe, the Middle East, and worldwide.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Whether a traveler requires a late-night Zvartnots Airport (EVN)
              pickup, an executive chauffeur sedan in Yerevan, an all-wheel-drive
              SUV for Dilijan and Tatev Monastery, or coordinated hotel and
              flight assistance, our focus remains clear communication and
              dependable execution.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                'Full-spectrum fleet: Economy, Comfort, SUVs, Luxury Sedans, Premium SUVs, and VIP Vans',
                'Private sightseeing routes and multi-day Armenia tour packages',
                'Transparent booking assistance without inflated claims or hidden surprises',
                `Direct phone & WhatsApp contact: ${SITE_CONFIG.phoneDisplay}`,
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#C59B43] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <CityButton variant="gold" onClick={() => navigate('/our-services')}>
                Explore Our 12 Services
              </CityButton>
              <CityButton variant="navy" onClick={() => openBookingModal()}>
                Get a Free Quote
              </CityButton>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/10]">
              <ResilientImage
                src={IMAGES.vipTransfer}
                alt="Chauffeur beside executive black tour van in Armenia"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 rounded-xl bg-[#F8F9FA] border border-slate-200 space-y-4">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                    {SITE_CONFIG.companyName}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Official Brand &amp; Direct Booking Contact
                  </p>
                </div>
                <BrandLogo variant="compact" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                <div>
                  <span className="block text-xs text-slate-500">Company Name</span>
                  <span className="font-semibold text-[#0A0D12]">{SITE_CONFIG.companyName}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Direct Booking Line</span>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-mono-num font-semibold text-[#0B172A] hover:underline"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Office Address (Placeholder)</span>
                  <span>{SITE_CONFIG.addressPlaceholder}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">Email Address (Placeholder)</span>
                  <span>{SITE_CONFIG.emailPlaceholder}</span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <CallNowButton variant="blackWhite" />
                <WhatsAppButton variant="cta" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
