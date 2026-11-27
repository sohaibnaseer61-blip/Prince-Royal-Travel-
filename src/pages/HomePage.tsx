import {
  Bike,
  Briefcase,
  Building2,
  CalendarCheck,
  Car,
  Compass,
  FileCheck2,
  Map,
  Plane,
  PlaneLanding,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Clock,
  HeartHandshake,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { ARMENIA_DESTINATIONS } from '../data/destinations';
import { SERVICES } from '../data/services';
import { IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { useFleet } from '../hooks/useFleet';
import {
  CallNowButton,
  CityButton,
  WhatsAppButton,
} from '../components/ActionButtons';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { QuickBookingForm } from '../components/QuickBookingForm';
import { ResilientImage } from '../components/ResilientImage';
import { SeoHead } from '../components/SeoHead';

const SERVICE_ICONS: Record<string, typeof Car> = {
  'car-rental': Car,
  'sports-bike-rental': Bike,
  'airport-pickup-drop': PlaneLanding,
  'luxury-car-rental': Sparkles,
  'private-driver-service': UserCheck,
  'armenia-tour-packages': Map,
  'sightseeing-tours': Compass,
  'hotel-booking': Building2,
  'flight-ticket-booking': Plane,
  'visa-assistance': FileCheck2,
  'long-term-car-rental': CalendarCheck,
  'self-drive-car-rental': Car,
};

const WHY_CHOOSE_PILLARS = [
  {
    title: 'Premium Travel Experience',
    desc: 'Thoughtfully coordinated routes, curated stays, and refined transport across Armenia.',
    icon: Sparkles,
  },
  {
    title: 'Reliable Transportation',
    desc: 'Punctual airport pickups, regional transfers, and road-ready vehicles inspected before every trip.',
    icon: ShieldCheck,
  },
  {
    title: 'Comfortable & Modern Vehicles',
    desc: 'Climate-controlled sedans, 4x4 SUVs, and executive vans tailored to city and alpine roads.',
    icon: Car,
  },
  {
    title: 'Professional Travel Assistance',
    desc: 'Direct coordination for flights, hotels, documentation guidance, and daily itinerary planning.',
    icon: Briefcase,
  },
  {
    title: 'Flexible Booking Options',
    desc: 'Short daily hires, extended monthly rentals, self-drive freedom, or private chauffeur service.',
    icon: Clock,
  },
  {
    title: 'Personalized Armenia Tours',
    desc: 'Private sightseeing schedules built around your interests, pace, and departure preferences.',
    icon: Map,
  },
  {
    title: 'Customer-Focused Service',
    desc: 'Responsive human support by phone or WhatsApp on +44 7300 092708 from arrival to departure.',
    icon: HeartHandshake,
  },
  {
    title: 'Convenient Airport Transfers',
    desc: 'Seamless pickups and drop-offs connecting Zvartnots Airport (EVN) with Yerevan and resorts.',
    icon: PlaneLanding,
  },
];

const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 't1',
    guestPlaceholder: '[Client Name Placeholder 1]',
    originPlaceholder: '[London, United Kingdom — Sample Placeholder]',
    servicePlaceholder: '[Luxury SUV & Private Driver Tour]',
    quotePlaceholder:
      '[Editable Sample Placeholder: Insert verified client feedback here describing their Armenia airport pickup, vehicle condition, and chauffeur experience.]',
  },
  {
    id: 't2',
    guestPlaceholder: '[Client Name Placeholder 2]',
    originPlaceholder: '[European Union / Middle East — Sample Placeholder]',
    servicePlaceholder: '[Multi-Day Armenia Tour Package]',
    quotePlaceholder:
      '[Editable Sample Placeholder: Replace with genuine guest comments covering Yerevan, Lake Sevan, Garni Temple, and hotel coordination.]',
  },
  {
    id: 't3',
    guestPlaceholder: '[Client Name Placeholder 3]',
    originPlaceholder: '[Corporate / Family Guest — Sample Placeholder]',
    servicePlaceholder: '[Self-Drive Car Rental in Armenia]',
    quotePlaceholder:
      '[Editable Sample Placeholder: Add verified customer testimonial regarding vehicle handover speed, comfort, and regional travel support.]',
  },
];

export function HomePage() {
  const { navigate, openBookingModal } = useRouter();
  const fleetCategories = useFleet();

  return (
    <>
      <SeoHead
        title="Prince Royal Travel | Luxury Fleet & Private Transfers in Armenia"
        description="Prince Royal Travel — Luxury fleet, private transfers, car rentals, sightseeing tours, hotels, and custom Armenia holiday packages."
        canonicalPath="/"
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#0A0D12] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroArarat}
            alt="Luxury SUV overlooking snow-capped Mount Ararat at golden hour in Armenia"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/65 to-[#0B172A]/60" />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#DFBA69] mb-4">
              Yerevan · Caucasus · International Travel Desk
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-white leading-[1.1]">
              Prince Royal Travel · Luxury Fleet · Private Transfers
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              Explore Armenia with premium car rentals, unforgettable sightseeing
              tours, airport transfers, luxury travel experiences, and
              personalized holiday packages.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <CityButton
                variant="gold"
                onClick={() => navigate('/our-services')}
              >
                Explore Our Services
              </CityButton>
              <CityButton
                variant="glass"
                onClick={() => openBookingModal({ serviceType: 'Armenia Journey' })}
              >
                Book Your Journey
              </CityButton>
              <WhatsAppButton
                variant="navy"
                label="WhatsApp for Booking"
                message="Hello, I would like to book travel or car rental services in Armenia."
              />
              <CallNowButton variant="blackWhite" label="Call Now" />
            </div>
          </div>

          {/* Integrated Hero Booking Bar */}
          <div className="mt-12 sm:mt-16">
            <QuickBookingForm />
          </div>
        </div>
      </section>

      {/* 2. Premium Services Section (All 12 Services) */}
      <section className="py-20 sm:py-24 bg-[#F8F9FA] text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828] mb-2">
                Complete Mobility &amp; Travel Concierge
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0D12]">
                Twelve Specialized Services Across Armenia
              </h2>
            </div>
            <CityButton
              variant="animated"
              icon="arrow"
              onClick={() => navigate('/our-services')}
            >
              View All Services
            </CityButton>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.slug] || Car;
              return (
                <article
                  key={svc.id}
                  className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden flex flex-col transition-all duration-200 hover:border-[#C59B43]/70 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B172A]">
                    <ResilientImage
                      src={svc.image}
                      alt={svc.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12]/65 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                      <span className="font-mono-num text-xs font-medium tracking-wide text-[#DFBA69]">
                        {svc.number} · {svc.category}
                      </span>
                      <Icon className="w-4 h-4 text-white/90" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                        {svc.shortName}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {svc.seoLead}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <a
                        href={`/services/${svc.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/services/${svc.slug}`);
                        }}
                        className="text-sm font-semibold text-[#0B172A] hover:text-[#9F7828] transition-colors inline-flex items-center gap-1"
                      >
                        <span>Explore Details</span>
                        <span aria-hidden="true">→</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          openBookingModal({ serviceType: svc.shortName })
                        }
                        className="text-xs font-semibold text-[#0A0D12] bg-slate-100 hover:bg-[#C59B43] px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-20 sm:py-24 bg-[#0B172A] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DFBA69]">
                Why Travel With Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                Composed Service for Every Kilometer in Armenia
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                From international arrivals at Zvartnots Airport to mountain
                monasteries and executive schedules in Yerevan, every booking is
                supported directly by our dedicated travel desk.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <CityButton
                  variant="gold"
                  onClick={() => openBookingModal({ serviceType: 'Travel Consultation' })}
                >
                  Get a Free Quote
                </CityButton>
                <CityButton
                  variant="glass"
                  onClick={() => navigate('/about-us')}
                >
                  About Us
                </CityButton>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-6 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-xs text-[#DFBA69]">
                        0{index + 1}.
                      </span>
                      <Icon className="w-5 h-5 text-[#C59B43]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Armenia Destinations Section (All 8 Landmarks) */}
      <section className="py-20 sm:py-24 bg-white text-[#0A0D12]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828] mb-2">
                Iconic Caucasus Landmarks
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0D12]">
                Explore Armenia’s Signature Destinations
              </h2>
            </div>
            <CityButton
              variant="blackWhite"
              onClick={() => navigate('/armenia-tour-packages')}
            >
              Explore Armenia
            </CityButton>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARMENIA_DESTINATIONS.map((dest) => (
              <article
                key={dest.id}
                className="group relative rounded-xl overflow-hidden bg-[#0A0D12] text-white aspect-[4/5] flex flex-col justify-end border border-slate-200"
              >
                <ResilientImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/55 to-transparent" />

                <div className="relative p-5 space-y-2">
                  <p className="text-xs text-[#DFBA69] font-medium">
                    {dest.region} · {dest.driveTimeFromYerevan}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {dest.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-3">
                    {dest.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        openBookingModal({
                          serviceType: `Tour / Transfer to ${dest.name}`,
                          destination: dest.name,
                        })
                      }
                      className="text-xs font-semibold text-white hover:text-[#DFBA69] inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Plan Visit to {dest.name}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Luxury Fleet Section (All 6 Categories) */}
      <section className="py-20 sm:py-24 bg-[#F8F9FA] text-[#0A0D12] border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828] mb-2">
                Self-Drive &amp; Chauffeur Fleet
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0D12]">
                Modern Vehicles for City Streets &amp; Mountain Passes
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <CityButton
                variant="navy"
                onClick={() => navigate('/car-rental')}
              >
                Standard Car Rental
              </CityButton>
              <CityButton
                variant="gold"
                onClick={() => navigate('/luxury-car-rental')}
              >
                Luxury Car Rental
              </CityButton>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleetCategories.map((vehicle) => (
              <article
                key={vehicle.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#0B172A] overflow-hidden">
                    <ResilientImage
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{vehicle.tier}</span>
                      <span className="font-mono-num font-medium text-[#0B172A]">
                        {vehicle.ratePlaceholder}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0A0D12]">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {vehicle.exampleModelsPlaceholder}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {vehicle.description}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-700 font-mono-num">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#C59B43]" aria-hidden="true" />
                        {vehicle.passengers}
                      </span>
                      <span>·</span>
                      <span>{vehicle.luggage}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center gap-3">
                  <CityButton
                    variant="cta"
                    className="flex-1"
                    onClick={() =>
                      openBookingModal({
                        serviceType: `${vehicle.name} Rental`,
                        vehicleType: vehicle.name,
                      })
                    }
                  >
                    Reserve Your Car
                  </CityButton>
                  <WhatsAppButton
                    variant="animated"
                    label="Quote"
                    message={`Hello, I would like availability and rates for ${vehicle.name} in Armenia.`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section (Editable Sample Placeholders) */}
      <section className="py-20 sm:py-24 bg-white text-[#0A0D12] border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9F7828] mb-2">
              Guest Feedback Layout · Editable Sample Placeholders
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0D12]">
              Client Stories &amp; Journey Impressions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Placeholder layout prepared for verified reviews from UK, European,
              Middle Eastern, and international guests once published.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_PLACEHOLDERS.map((item) => (
              <figure
                key={item.id}
                className="p-6 rounded-xl bg-[#F8F9FA] border border-slate-200 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm text-slate-700 leading-relaxed italic">
                  “{item.quotePlaceholder}”
                </blockquote>
                <figcaption className="pt-4 border-t border-slate-200 space-y-0.5">
                  <p className="text-sm font-semibold text-[#0A0D12]">
                    {item.guestPlaceholder}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.originPlaceholder} · {item.servicePlaceholder}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-xl bg-[#0B172A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">
                Speak directly with our Armenia booking desk
              </p>
              <p className="text-xs text-white/75 mt-0.5">
                Available for custom tours, airport transfers, and vehicle reservations: {SITE_CONFIG.phoneDisplay}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CallNowButton variant="gold" label="Call Now" />
              <WhatsAppButton variant="glass" label="WhatsApp Us" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA Section */}
      <FinalCtaSection />
    </>
  );
}
