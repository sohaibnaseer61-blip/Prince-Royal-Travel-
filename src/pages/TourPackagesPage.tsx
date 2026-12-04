import { useState } from 'react';
import { CityButton, WhatsAppButton } from '../components/ActionButtons';
import {
  CheckVerifiedIcon,
  CoinsModernIcon,
  CreditCardModernIcon,
  MapPinDuotoneIcon,
} from '../components/ModernIcons';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { SUPPORTED_CURRENCIES, SupportedCurrency, useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { TOUR_PACKAGES, PackageCategory } from '../catalog/packages';
import { IMAGES } from '../catalog/siteConfig';

const PACKAGE_FILTERS: Array<'All' | PackageCategory> = [
  'All',
  'Family',
  'Couple & Honeymoon',
  'Private',
  'Weekend',
  'Custom',
  'Worldwide',
];

export function TourPackagesPage() {
  const { openBookingModal } = useRouter();
  const { settings, getPageMeta } = useSiteContent();
  const { currency, setCurrency, formatRateDisplay } = useCurrency();
  const [selectedCategory, setSelectedCategory] = useState<'All' | PackageCategory>('All');

  const meta = getPageMeta('/armenia-tour-packages', {
    hero_title: 'Armenia Tour Packages',
    hero_subtitle:
      'Tailored Armenia holiday packages—family trips, couple & honeymoon escapes, private multi-day tours, weekend itineraries, and worldwide travel planning.',
    hero_image: IMAGES.tsaghkadzorAlpine,
    seo_title: 'Armenia Tour Packages | Family, Honeymoon, Private & Multi-Day Holidays',
    meta_description:
      'Book private Armenia tour packages covering Yerevan, Lake Sevan, Garni, Geghard, Dilijan, Tsaghkadzor, Tatev, and international destinations.',
  });

  const visiblePackages = TOUR_PACKAGES.filter(
    (pkg) => selectedCategory === 'All' || pkg.category === selectedCategory
  );

  return (
    <>
      <SeoHead
        title={meta.seo_title}
        description={meta.meta_description}
        canonicalPath="/armenia-tour-packages"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Armenia Tour Packages', path: '/armenia-tour-packages' },
        ]}
        serviceName="Armenia & Worldwide Holiday Tour Packages"
      />

      <PageHero
        title={meta.hero_title}
        subtitle={meta.hero_subtitle}
        image={meta.hero_image}
        imageAlt="Boutique timber-and-stone alpine mountain hotel overlooking snow-dusted peaks in Tsaghkadzor, Armenia"
        imagePosition="object-[60%_38%] lg:object-[center_40%]"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Armenia Tour Packages', path: '/armenia-tour-packages' },
        ]}
        primaryCtaLabel="Request Custom Package Quote"
        primaryCtaService="Custom Armenia Tour Package"
      />

      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Controls Row: Category Filters & Multi-Currency Selector */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {PACKAGE_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#071B3A] text-[#C9A24A]'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#C9A24A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white border border-slate-200 self-start">
              <CoinsModernIcon className="w-4 h-4 text-[#9E7823] ml-2" />
              {SUPPORTED_CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code as SupportedCurrency)}
                  className={`px-2.5 py-1 rounded-md font-mono-num text-xs font-semibold cursor-pointer ${
                    currency === c.code
                      ? 'bg-[#071B3A] text-[#C9A24A]'
                      : 'text-slate-600 hover:text-[#071B3A]'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {/* Tour Package Showcase Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {visiblePackages.map((pkg) => (
              <article
                key={pkg.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C9A24A] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#071B3A] overflow-hidden relative">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Multi-Image Thumbnail Strip */}
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1">
                    {pkg.galleryImages.map((imgSrc, idx) => (
                      <div key={`${pkg.id}-g-${idx}`} className="aspect-[16/9] overflow-hidden">
                        <ResilientImage
                          src={imgSrc}
                          alt={`${pkg.title} highlight ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#9E7823]">
                        {pkg.category} · {pkg.duration}
                      </span>
                      <span className="font-mono-num font-semibold text-[#071B3A]">
                        {formatRateDisplay(pkg.pricePlaceholder)}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-semibold text-[#071B3A]">
                      {pkg.title}
                    </h2>

                    <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                      <MapPinDuotoneIcon className="w-4 h-4 text-[#9E7823] shrink-0" />
                      <span>{pkg.routeSummary}</span>
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed">{pkg.description}</p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 pt-1">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckVerifiedIcon className="w-4 h-4 text-[#C9A24A] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                  <CityButton
                    variant="gold"
                    className="flex-1"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Tour Package: ${pkg.title}`,
                        destination: pkg.destination,
                        preferredCurrency: currency,
                      })
                    }
                  >
                    Book / Request Quote
                  </CityButton>
                  <WhatsAppButton
                    variant="navy"
                    label="WhatsApp Concierge"
                    message={`Hello ${settings.company_name}, I would like a quote in ${currency} for "${pkg.title}".`}
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Booking & Currency Settlement Note */}
          <Reveal className="rounded-2xl bg-[#071B3A] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#C9A24A]/35">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A24A] flex items-center gap-1.5">
                <CreditCardModernIcon className="w-4 h-4" />
                <span>Custom Package Pricing &amp; International Settlement</span>
              </p>
              <h3 className="font-display text-2xl font-semibold">
                Every Tour Package is Tailored Around Your Group &amp; Dates
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Share your passenger count, hotel preference, and dates—we prepare a clear quote in
                USD, AMD, EUR, or GBP. Settle upon arrival in Yerevan, via corporate bank invoice, or
                card link once confirmed.
              </p>
            </div>
            <CityButton
              variant="gold"
              onClick={() =>
                openBookingModal({
                  serviceType: 'Bespoke Multi-Day Package',
                  preferredCurrency: currency,
                })
              }
            >
              Start Custom Quote
            </CityButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
