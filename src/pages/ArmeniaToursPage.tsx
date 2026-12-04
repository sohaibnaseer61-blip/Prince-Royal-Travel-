import { BedDouble, FileCheck2, Mountain, Ticket } from 'lucide-react';
import { CityButton, WhatsAppButton } from '../components/ActionButtons';
import {
  CommercialPlaneIcon,
  CompassRouteIcon,
  MapPinDuotoneIcon,
} from '../components/ModernIcons';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { YerevanLocationMap } from '../components/YerevanLocationMap';
import { useCurrency } from '../context/CurrencyContext';
import { useRouter } from '../context/RouterContext';
import { useSiteContent } from '../context/SiteContentContext';
import { ARMENIA_DESTINATIONS } from '../catalog/destinations';
import { IMAGES } from '../catalog/siteConfig';

export function ArmeniaToursPage() {
  const { openBookingModal, navigate } = useRouter();
  const { settings, getPageMeta } = useSiteContent();
  const { currency } = useCurrency();

  const meta = getPageMeta('/armenia-tours', {
    hero_title: 'Armenia Travel & Tours',
    hero_subtitle:
      'Private guided tours, Yerevan sightseeing, mountain escapes, 24/7 EVN airport transfers, plus coordinated hotel, flight & visa travel assistance across Armenia.',
    hero_image: IMAGES.geghardMonastery,
    seo_title: 'Armenia Travel & Tours | Yerevan, Sevan, Garni, Geghard, Dilijan, Tsaghkadzor & Tatev',
    meta_description:
      'Explore Yerevan, Lake Sevan, Garni Temple, Geghard Monastery, Dilijan, Tsaghkadzor, and Tatev Monastery with private drivers and 24/7 airport transfers.',
  });

  return (
    <>
      <SeoHead
        title={meta.seo_title}
        description={meta.meta_description}
        canonicalPath="/armenia-tours"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Armenia Travel & Tours', path: '/armenia-tours' },
        ]}
        serviceName="Armenia Sightseeing Tours, Airport Transfers & Travel Desk"
      />

      <PageHero
        title={meta.hero_title}
        subtitle={meta.hero_subtitle}
        image={meta.hero_image}
        imageAlt="Geghard Monastery carved into basalt cliffs in Armenia at golden sunset"
        imagePosition="object-[62%_center] lg:object-center"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Armenia Travel & Tours', path: '/armenia-tours' },
        ]}
        primaryCtaLabel="Book Private Armenia Tour"
        primaryCtaService="Armenia Sightseeing & Guided Tour"
      />

      {/* Tour Styles Strip */}
      <section className="py-12 bg-white border-b border-slate-200">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: CompassRouteIcon,
              title: 'Yerevan City Tours',
              desc: 'Cascade Complex, Republic Square, Mother Armenia overlook, and cultural avenues.',
            },
            {
              icon: Mountain,
              title: 'Mountain & Nature Tours',
              desc: 'Lake Sevan turquoise shores, Dilijan emerald forests, and Tsaghkadzor ropeways.',
            },
            {
              icon: MapPinDuotoneIcon,
              title: 'Cultural & UNESCO Landmarks',
              desc: 'Garni Temple, rock-hewn Geghard Monastery, Khor Virap, and Tatev Monastery.',
            },
            {
              icon: CommercialPlaneIcon,
              title: 'Private Driver & Airport EVN',
              desc: 'Flexible private sightseeing with 24/7 Zvartnots Airport arrival & hotel drop-off.',
            },
          ].map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-5 rounded-2xl bg-[#F5F6F8] border border-slate-200 space-y-2"
              >
                <div className="w-10 h-10 rounded-lg bg-[#071B3A] text-[#C9A24A] flex items-center justify-center">
                  <IconComp className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-semibold text-[#071B3A]">
                  {pillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </Reveal>
      </section>

      {/* All 7 Key Armenia Destinations Grid */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7823]">
                Essential Armenian Landmarks
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071B3A]">
                Explore All 7 Key Regions &amp; Landmarks
              </h2>
            </div>
            <CityButton
              variant="gold"
              onClick={() => navigate('/armenia-tour-packages')}
            >
              Compare Multi-Day Packages →
            </CityButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARMENIA_DESTINATIONS.map((dest) => (
              <article
                key={dest.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C9A24A] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#071B3A] overflow-hidden">
                    <ResilientImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-mono-num font-semibold text-[#9E7823]">
                      {dest.region} · {dest.driveTimeFromYerevan}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#071B3A]">
                      {dest.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{dest.description}</p>
                    <ul className="space-y-1 text-xs text-slate-700 pt-1">
                      {dest.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#C9A24A] font-bold">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-6 flex items-center gap-2.5">
                  <CityButton
                    variant="gold"
                    className="flex-1"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `Private Day Tour: ${dest.name}`,
                        destination: dest.name,
                        preferredCurrency: currency,
                      })
                    }
                  >
                    Book {dest.name} Tour
                  </CityButton>
                  <WhatsAppButton
                    variant="navy"
                    label="Inquire"
                    message={`Hello ${settings.company_name}, I'd like to plan a private visit to ${dest.name} in Armenia.`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consolidated Travel Concierge Desk: Airport EVN, Hotels, Flights, Visa Assistance */}
      <section className="py-16 sm:py-20 bg-[#071B3A] text-white">
        <Reveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">
              Complete Arrival &amp; Concierge Support
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold">
              Airport Transfers, Hotels, Flights &amp; Visa Assistance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: CommercialPlaneIcon,
                title: 'Zvartnots Airport (EVN) Transfers',
                detail:
                  '24/7 private pickup & drop-off at EVN and Shirak Airport with live flight tracking and meet-and-greet signage.',
                cta: 'Book Airport Transfer',
              },
              {
                icon: BedDouble,
                title: 'Hotel & Resort Coordination',
                detail:
                  'Handpicked Yerevan city hotels, Lake Sevan lakeside resorts, Dilijan forest lodges, and Tsaghkadzor suites.',
                cta: 'Request Hotel Options',
              },
              {
                icon: Ticket,
                title: 'Flight Ticket Booking',
                detail:
                  'Round-trip flight scheduling connecting Yerevan with Dubai, Europe, Middle East, and global carriers.',
                cta: 'Inquire on Flights',
              },
              {
                icon: FileCheck2,
                title: 'Visa & Documentation Guidance',
                detail:
                  'Friendly assistance preparing invitation itineraries, hotel confirmations, and entry checklist documents.',
                cta: 'Request Visa Support',
              },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white/[0.05] border border-white/15 flex flex-col justify-between gap-4"
                >
                  <div>
                    <IconComp className="w-6 h-6 text-[#C9A24A] mb-3" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openBookingModal({
                        serviceType: item.title,
                        preferredCurrency: currency,
                      })
                    }
                    className="text-xs font-semibold text-[#C9A24A] hover:text-white text-left cursor-pointer"
                  >
                    {item.cta} →
                  </button>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Interactive Yerevan & Landmarks Google Map */}
      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <YerevanLocationMap compact />
        </div>
      </section>
    </>
  );
}
