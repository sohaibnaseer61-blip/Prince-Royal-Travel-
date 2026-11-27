import { Check, Compass, Clock } from 'lucide-react';
import { CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { ARMENIA_DESTINATIONS } from '../data/destinations';
import { TOUR_PACKAGES } from '../data/packages';
import { IMAGES } from '../data/siteConfig';

export function TourPackagesPage() {
  const { navigate, openBookingModal } = useRouter();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Armenia Tour Packages', path: '/armenia-tour-packages' },
  ];

  const faqs = [
    {
      question: 'Are Armenia tour packages private for my group or family?',
      answer:
        'Yes. We arrange private vehicle and driver itineraries customized to your travel dates, passenger count, and preferred pace across Armenia.',
    },
    {
      question: 'Can airport transfers and hotel assistance be added to a package?',
      answer:
        'Yes, Zvartnots International Airport (EVN) pickup and drop-off along with hotel recommendations can be combined into one coordinated itinerary.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Armenia Tour Packages | Discover Armenia's Beauty"
        description="Discover unforgettable Armenia tour packages featuring Yerevan, Lake Sevan, Garni Temple, Geghard Monastery, Dilijan, Khor Virap, and Tatev Monastery."
        canonicalPath="/armenia-tour-packages"
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        serviceName="Armenia Tour Packages"
      />

      <PageHero
        title="Armenia Tour Packages"
        subtitle="Discover unforgettable Armenia tour packages featuring historic landmarks, breathtaking mountains, beautiful lakes, cultural attractions, and exciting sightseeing experiences."
        image={IMAGES.heroArarat}
        imageAlt="Snow-capped Mount Ararat overlooking historic Armenia hills and black luxury SUV"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Customize Your Tour"
        primaryCtaService="Armenia Tour Package"
      />

      {/* Curated Private Itineraries */}
      <section className="py-16 sm:py-24 bg-[#F8F9FA] text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828] mb-2">
              Private Sightseeing &amp; Multi-Day Circuits
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0D12]">
              Curated Armenia Holiday &amp; Sightseeing Packages
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TOUR_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-xl"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#0B172A] overflow-hidden">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0B172A]">
                        <Clock className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
                        {pkg.duration}
                      </span>
                      <span className="font-mono-num font-medium text-[#9F7828]">
                        {pkg.pricePlaceholder}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#0A0D12]">
                      {pkg.title}
                    </h3>

                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#C59B43] shrink-0" aria-hidden="true" />
                      <span>{pkg.routeSummary}</span>
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pkg.description}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {pkg.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check
                            className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                  <CityButton
                    variant="gold"
                    onClick={() =>
                      openBookingModal({
                        serviceType: pkg.title,
                        destination: pkg.routeSummary,
                      })
                    }
                  >
                    Book This Tour
                  </CityButton>
                  <WhatsAppButton
                    variant="navy"
                    label="WhatsApp Itinerary"
                    message={`Hello, I would like a quote for the ${pkg.title}.`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Landmarks Strip */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0D12]">
                Destinations Featured Across Our Packages
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Combine any of Armenia’s iconic landmarks with a private driver or self-drive SUV.
              </p>
            </div>
            <CityButton
              variant="animated"
              icon="arrow"
              onClick={() => navigate('/services/sightseeing-tours')}
            >
              Sightseeing Tours Service
            </CityButton>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARMENIA_DESTINATIONS.map((d) => (
              <div
                key={d.id}
                className="p-5 rounded-xl bg-[#F8F9FA] border border-slate-200 space-y-2"
              >
                <p className="text-xs text-[#9F7828] font-medium">
                  {d.region} · {d.driveTimeFromYerevan}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                  {d.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visible FAQs */}
      <section className="py-16 bg-[#F8F9FA] border-t border-slate-200">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0D12]">
            Tour Package Questions
          </h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-xl px-6">
            {faqs.map((f) => (
              <div key={f.question} className="py-5 space-y-1.5">
                <h3 className="text-base font-semibold text-[#0A0D12]">
                  {f.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
