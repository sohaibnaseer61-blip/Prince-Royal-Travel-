import { useState } from 'react';
import { Check, Users } from 'lucide-react';
import { CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { QuickBookingForm } from '../components/QuickBookingForm';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../data/siteConfig';
import { useFleet } from '../hooks/useFleet';

export function CarRentalPage() {
  const { navigate, openBookingModal } = useRouter();
  const fleetCategories = useFleet();
  const [tierFilter, setTierFilter] = useState<'All' | 'Standard Fleet' | 'Luxury Fleet'>('All');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Car Rental', path: '/car-rental' },
  ];

  const visibleFleet =
    tierFilter === 'All'
      ? fleetCategories
      : fleetCategories.filter((f) => f.tier === tierFilter);

  const faqs = [
    {
      question: 'Can I book self-drive or chauffeur-driven car hire in Armenia?',
      answer:
        'Yes. You can choose independent self-drive car rental (subject to driving eligibility and rental terms) or hire any category with a private local driver.',
    },
    {
      question: 'Do you offer long-term monthly car rentals in Yerevan?',
      answer:
        'Yes. Flexible monthly and extended car rental packages are available for business travelers, relocations, and long stays.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Car Rental in Armenia | Affordable & Reliable Vehicle Hire"
        description="Discover convenient car rental services in Armenia. Modern economy cars, comfort sedans, SUVs, luxury vehicles, and group vans for self-drive or chauffeur hire."
        canonicalPath="/car-rental"
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        serviceName="Car Rental in Armenia"
      />

      <PageHero
        title="Car Rental in Armenia"
        subtitle="Discover convenient car rental services in Armenia and explore the country at your own pace. Choose from comfortable, reliable, and modern vehicles for city travel, business trips, family holidays, and sightseeing adventures."
        image={IMAGES.premiumSuv}
        imageAlt="Modern SUV driving through Caucasus highland highway in Armenia"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Reserve Your Car"
        primaryCtaService="Car Rental in Armenia"
      />

      {/* Quick Booking Strip */}
      <section className="py-12 bg-[#0B172A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <QuickBookingForm compact />
        </div>
      </section>

      {/* Fleet Categories */}
      <section className="py-16 sm:py-24 bg-[#F8F9FA] text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828] mb-2">
                Full Vehicle Range · Car Hire Armenia
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A0D12]">
                Choose Your Ideal Vehicle Class
              </h2>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl self-start">
              {(['All', 'Standard Fleet', 'Luxury Fleet'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tierFilter === tier
                      ? 'bg-[#0B172A] text-white'
                      : 'text-slate-700 hover:text-[#0A0D12]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleFleet.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#0B172A] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{item.driveOptions}</span>
                      <span className="font-mono-num font-medium text-[#9F7828]">
                        {item.ratePlaceholder}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0A0D12]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500">{item.exampleModelsPlaceholder}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono-num text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
                        {item.passengers}
                      </span>
                      <span>·</span>
                      <span>{item.luggage}</span>
                    </div>
                    <ul className="pt-2 space-y-1.5 border-t border-slate-100">
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-slate-600">
                          <Check className="w-3.5 h-3.5 text-[#C59B43] shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex gap-3">
                  <CityButton
                    variant="gold"
                    className="flex-1"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Car Rental — ${item.name}`,
                        vehicleType: item.name,
                      })
                    }
                  >
                    Reserve Your Car
                  </CityButton>
                  <WhatsAppButton
                    variant="navy"
                    label="WhatsApp"
                    message={`Hello, I want to check availability for ${item.name} in Armenia.`}
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Internal Links to Specialized Rental Options */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Self-Drive Car Rental',
                desc: 'Independent travel across Yerevan, Lake Sevan, and scenic highways subject to driving eligibility.',
                path: '/services/self-drive-car-rental',
              },
              {
                title: 'Long-Term Car Rental',
                desc: 'Monthly and extended vehicle hire solutions for business assignments and relocations.',
                path: '/services/long-term-car-rental',
              },
              {
                title: 'Sports Bike Rental',
                desc: 'Modern high-performance sports bikes for Yerevan boulevards and scenic Armenian mountain highways.',
                path: '/services/sports-bike-rental',
              },
            ].map((link) => (
              <div
                key={link.path}
                className="p-6 rounded-xl bg-white border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                    {link.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{link.desc}</p>
                </div>
                <CityButton
                  variant="animated"
                  icon="arrow"
                  onClick={() => navigate(link.path)}
                  className="self-start"
                >
                  Explore Option
                </CityButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0D12]">
            Car Rental FAQs
          </h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((f) => (
              <div key={f.question} className="py-5 space-y-1.5">
                <h3 className="text-base font-semibold text-[#0A0D12]">{f.question}</h3>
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
