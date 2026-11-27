import { useState } from 'react';
import { CityButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { SERVICES } from '../data/services';
import { IMAGES } from '../data/siteConfig';

type CategoryFilter =
  | 'All'
  | 'Car & Mobility'
  | 'Tours & Transfers'
  | 'Travel Concierge';

export function OurServicesPage() {
  const { navigate, openBookingModal } = useRouter();
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Our Services', path: '/our-services' },
  ];

  const filtered =
    filter === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === filter);

  return (
    <>
      <SeoHead
        title="Our Services | Armenia Car Rental, Tours, Transfers & Travel Support"
        description="Explore all 12 travel and transportation services in Armenia: car rental, luxury vehicles, airport transfers, private drivers, tour packages, hotels, flights, and visa guidance."
        canonicalPath="/our-services"
        breadcrumbs={breadcrumbs}
      />

      <PageHero
        title="Our Complete Armenia Travel & Rental Services"
        subtitle="Twelve tailored ground transport, sightseeing, and travel concierge services designed for comfort, clarity, and reliability across Armenia."
        image={IMAGES.garniGeghard}
        imageAlt="Garni Temple above Azat Gorge in Armenia"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Book Any Service"
        primaryCtaService="Armenia Travel Services"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FA] text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0D12]">
                Browse by Service Category
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Select any service below to read full specifications, FAQs, and booking options.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl self-start">
              {(
                [
                  'All',
                  'Car & Mobility',
                  'Tours & Transfers',
                  'Travel Concierge',
                ] as CategoryFilter[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === cat
                      ? 'bg-[#0B172A] text-white shadow-sm'
                      : 'text-slate-700 hover:text-[#0A0D12]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((svc) => (
              <article
                key={svc.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#C59B43]/70 hover:shadow-lg"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#0B172A] overflow-hidden">
                    <ResilientImage
                      src={svc.image}
                      alt={svc.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="text-xs text-slate-500 font-medium">
                      <span className="font-mono-num text-[#9F7828] mr-1.5">
                        {svc.number}.
                      </span>
                      <span>{svc.category}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0A0D12]">
                      {svc.h1}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {svc.seoLead}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <CityButton
                    variant="animated"
                    icon="arrow"
                    onClick={() => navigate(`/services/${svc.slug}`)}
                  >
                    Service Page
                  </CityButton>
                  <CityButton
                    variant="gold"
                    onClick={() =>
                      openBookingModal({ serviceType: svc.shortName })
                    }
                  >
                    {svc.ctaLabel}
                  </CityButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
