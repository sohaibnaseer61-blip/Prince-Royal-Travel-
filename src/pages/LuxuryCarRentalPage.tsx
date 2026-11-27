import { Check, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { CallNowButton, CityButton, WhatsAppButton } from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';
import { useRouter } from '../context/RouterContext';
import { IMAGES } from '../data/siteConfig';
import { useFleet } from '../hooks/useFleet';

export function LuxuryCarRentalPage() {
  const { navigate, openBookingModal } = useRouter();
  const fleetCategories = useFleet();
  const luxuryFleet = fleetCategories.filter((f) => f.tier === 'Luxury Fleet');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Luxury Car Rental', path: '/luxury-car-rental' },
  ];

  const faqs = [
    {
      question: 'Can I book a luxury sedan or premium SUV with a private chauffeur?',
      answer:
        'Yes. All Luxury Sedans, Premium SUVs, and Executive Vans can be reserved with a professional chauffeur for airport transfers, business meetings, or private Armenia tours.',
    },
    {
      question: 'Are luxury vehicles available for weddings and VIP events in Yerevan?',
      answer:
        'Yes. We coordinate bespoke vehicle reservations for VIP arrivals, diplomatic delegations, weddings, and private celebrations.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Luxury Car Rental in Armenia | Premium Travel Experience"
        description="Experience Armenia in style with luxury car rental. Flagship sedans, premium SUVs, and VIP vans with optional private chauffeur in Yerevan and across Armenia."
        canonicalPath="/luxury-car-rental"
        breadcrumbs={breadcrumbs}
        faqs={faqs}
        serviceName="Luxury Car Rental in Armenia"
      />

      <PageHero
        title="Luxury Car Rental in Armenia"
        subtitle="Experience Armenia in style with premium luxury car rental services. Choose elegant vehicles for business travel, special occasions, VIP transportation, and luxury holidays."
        image={IMAGES.luxurySedan}
        imageAlt="Obsidian black flagship luxury sedan outside a contemporary stone pavilion"
        breadcrumbs={breadcrumbs}
        primaryCtaLabel="Reserve Luxury Vehicle"
        primaryCtaService="Luxury Car Rental in Armenia"
      />

      {/* Executive Showcase */}
      <section className="py-16 sm:py-24 bg-[#0A0D12] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-16 border-b border-white/10">
            {[
              {
                icon: Sparkles,
                title: 'Executive Presentation',
                desc: 'Immaculate exterior finish, whisper-quiet interiors, and refined cabin comfort for VIP itineraries.',
              },
              {
                icon: UserCheck,
                title: 'Private Chauffeur Option',
                desc: 'Pair any luxury vehicle with a courteous, experienced local driver for effortless Yerevan and regional travel.',
              },
              {
                icon: ShieldCheck,
                title: 'Discreet Coordination',
                desc: 'Direct booking support for executive schedules, Zvartnots tarmac/VIP arrivals, and special events.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-white/[0.04] border border-white/10 space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#DFBA69]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-14 space-y-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DFBA69] mb-2">
                Flagship Fleet Selection
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Luxury Sedans, Premium SUVs &amp; Executive Vans
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {luxuryFleet.map((vehicle) => (
                <article
                  key={vehicle.id}
                  className="rounded-2xl bg-[#0B172A] border border-white/15 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <ResilientImage
                        src={vehicle.image}
                        alt={vehicle.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-xs text-white/70">
                        <span>{vehicle.driveOptions}</span>
                        <span className="font-mono-num text-[#DFBA69]">
                          {vehicle.ratePlaceholder}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {vehicle.name}
                      </h3>
                      <p className="text-xs text-white/60">
                        {vehicle.exampleModelsPlaceholder}
                      </p>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {vehicle.description}
                      </p>
                      <ul className="space-y-2 pt-2">
                        {vehicle.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 text-xs text-white/80"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#DFBA69] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-3 border-t border-white/10 flex flex-wrap gap-3">
                    <CityButton
                      variant="gold"
                      className="flex-1"
                      onClick={() =>
                        openBookingModal({
                          serviceType: `Luxury Car Rental — ${vehicle.name}`,
                          vehicleType: vehicle.name,
                        })
                      }
                    >
                      Reserve Your Car
                    </CityButton>
                    <WhatsAppButton
                      variant="glass"
                      label="WhatsApp"
                      message={`Hello, I am interested in reserving ${vehicle.name} in Armenia.`}
                    />
                  </div>
                </article>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <p className="text-sm text-white/75">
                Looking for standard daily rentals or chauffeur-only itineraries?
              </p>
              <div className="flex flex-wrap gap-3">
                <CityButton variant="glass" onClick={() => navigate('/services/private-driver-service')}>
                  Private Driver Service
                </CityButton>
                <CallNowButton variant="gold" label="Call +44 7300 092708" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white text-[#0A0D12]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            Luxury Rental Questions
          </h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((f) => (
              <div key={f.question} className="py-5 space-y-1.5">
                <h3 className="text-base font-semibold">{f.question}</h3>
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
